# Design: well, reservoir and irrigation management

Status: approved. Phase 1 is implemented; section 10 lists what is still open.

This document covers two repositories:

| Repository | Role |
| --- | --- |
| `Well-management-HA-custom-integration` | Measures, decides and protects the pump. Works without the card. |
| `garden-well-ha-lovelace-card` (this one) | Shows the system and lets the user tune it. Contains no control logic. |

They are installed separately through HACS. The integration's entities are the contract between them.

## 1. Goals

- Manage a well, a well with a reservoir, or a rainwater reservoir, from a strong well to one that runs dry in summer.
- Ask only for what the chosen kind of system needs. Every sensor and pump property is optional.
- Notice broken sensors and keep working safely without them.
- Replace hand-written pump automations and helpers with one configurable system.
- Always explain the current state, for example "Waiting: level 6.62 m, starts at 6.69 m".
- Keep irrigation optional. Wells and reservoirs work without it.

Not goals: regulating flow (valves are set by hand; flow is only measured) and replacing hardware dry-run protection.

## 2. Reference installation

The first real system, used to check the design. All values are configuration, not constants.

```text
low-yield well --> submersible pump --> flow meter 1 --> underground reservoir
                                                               |
                        irrigation zones <-- flow meter 2 <-- pump
```

- **Well:** water-column sensor, 160 mm casing (approximate), about 400 mm gravel-packed bore. The inflow is very weak, so the reservoir is filled slowly to build a supply for high-pressure irrigation.
- **Submersible pump:** a Zigbee smart plug switches the mains supply of a frequency converter, which drives the pump. It has its own dry-run protection and stops by itself.
- **Outlet pump:** brings water from the reservoir to the taps and the irrigation. It has its own dry-run protection, stops by itself and needs no switch.
- **Reservoir:** 2,000 l nominal, about 80–90 % usable. Two float sensors report "full" and "empty". A separate mechanical float valve closes the inlet when the reservoir is completely full, and the converter is then expected to stop the pump.
- **Current rules:** start above the 24 h maximum level minus 0.5 m, stop below 4.5 m, start only between 01:00 and 23:00.

Two gaps in the current rules that the integration must close:

1. The time and start-level conditions only apply when the plug is off. If the plug stays on, the converter can restart the pump at any time, including during the rest period.
2. If the 24 h maximum falls below 5.0 m, the start level drops below the stop level.

## 3. Model

### 3.1 Kinds of systems

One configuration entry is one system. The first question is where the water comes from:

| Kind | Parts | What the integration does |
| --- | --- | --- |
| Well | A well that is its own storage | Guards the pump |
| Well with a reservoir | Well, reservoir, optional outlet pump | Fills the reservoir, guards the outlet pump |
| Rainwater reservoir | Reservoir, optional outlet pump | Guards the outlet pump |

More wells can be added to a reservoir. If water also arrives unmetered, such as rain, the stored volume is not counted from the meters.

**Filling** means the integration switches the pump on and off. **Guarding** means somebody else uses the pump and the integration only keeps it from running without water. It switches a guarded pump on again only if it switched it off itself *and* the pump stops by itself. Any other pump could run without end after the need for water is gone.

### 3.2 Pump properties

All are optional.

| Property | Effect |
| --- | --- |
| Switch | Without one, the pump is only watched |
| Own dry-run protection | Missing flow is shown but does not lock the pump. The stop level and the reaction to lost sensors still apply |
| Stops by itself | "On but idle" is normal. A full reservoir waits for the pump to stop before the switch goes off |
| Flow, total, power | Used for litres, for "really pumping" and for protection |

A guarded pump that stops by itself is judged dry only if it draws power without moving water.

### 3.3 Level sensors

Wells and reservoirs use the same block, in any combination:

- a numeric sensor: column height, distance from the top, percent or litres;
- a low float;
- a high float.

Rules:

- The stricter one wins. A dry low float stops the pump even if the number says 3 m. A reached high float ends filling.
- If the number is lost, the floats take over when they are sufficient, and the card says so. Otherwise the pump stops.
- With floats only, the low one stops the pump and the high one allows it again. Without a high float a set time has to pass.
- Without a numeric sensor there is no 24 h maximum, so the adaptive strategy is not offered.
- Filling needs a way to detect "full": a high float or a numeric sensor.

### 3.4 Contradictions

A contradiction is reported after two minutes and disappears once the readings have agreed for two minutes.

| Seen | Suspect |
| --- | --- |
| Full and dry at once, no number | Both floats |
| Full and dry at once, with a number | The float the number speaks against |
| One float against the number, the other float supports it | The number |
| One float against the number, no other witness | Both |
| Negative, above the height, or an impossible jump | The number |
| Much water left, still "full" (or came, still "dry") | That float |

The last row needs meters on both sides. The limit is 15 % of the volume, at least 50 l.

Until it is resolved, the safer reading applies; a disputed reservoir is not filled. The system always says "suspect" and never leaves out a sensor by itself. The user can do that with a switch. It is refused if nothing would protect the pump any more, and the card keeps showing which sensors are ignored.

Contradictions appear in the card, in Home Assistant's repairs and in the `problem` sensor, which can drive a phone notification.

## 4. Pump control

### 4.1 Start and stop levels

| Strategy | Start | Stop | For |
| --- | --- | --- | --- |
| Fixed | Fixed level | Fixed level | Strong wells |
| Adaptive | 24 h maximum − offset | Fixed level | Weak or seasonal wells |
| Floats | High float, or a set time | Low float | Wells without a numeric sensor |
| Timed | After a rest time | After a run time | Filling from a well without any level sensor |

For the adaptive strategy:

```text
start_level = max(max_24h - start_offset, stop_level + min_spread)
```

If `start_level` is above `max_24h`, the well has not recovered enough. The pump stays off and the state is "well too low". A start needs the level to stay above the threshold for a set time, so sensor noise does not trigger it. The 24 h maximum survives a Home Assistant restart.

### 4.2 Rest period

An optional daily window for wells, off by default, 23:00–01:00 in the reference installation, in local time. At its start the integration switches the pump **off**; it does not merely block new starts. The recovery measured in this window supports the yield estimate.

### 4.3 Pumping modes

Only for pumps that fill a reservoir.

| Mode | Behaviour |
| --- | --- |
| Economy | Starts only below a chosen reserve, optionally only while a chosen entity is on (a schedule or a solar surplus) |
| Normal | Fills whenever the reservoir is not full and the well has enough water |
| Maximum | Starts as soon as the level is `min_spread` above the stop level. Water flows into a low well faster, so this gets the most out of a weak one |

An optional automatic selection picks the mode from the stored volume and the well yield. No mode overrides the stop level, the rest period or a protection.

### 4.4 Order of decisions

The first matching rule wins. Rules 6 and 8 apply only to filling pumps:

1. Control is off: do nothing. In monitor only, the rules below are evaluated and logged, but no command is sent.
2. A fault is active: off.
3. No sensor is left to judge the source or the reservoir: off after a short grace period.
4. Level is below the stop level, or the low float is dry: off. A disputed reservoir also ends filling.
5. Rest period: off.
6. Reservoir is full: off, using the gentle stop below.
7. Pump is running: keep running until a rule above applies or the maximum run time is reached.
8. Mode, start level, minimum off time and starts-per-hour limit all allow it: on.
9. Otherwise: wait and report which condition is missing.

### 4.5 Switching the converter's supply

- Enforce a minimum off time and a maximum number of starts per hour.
- **Gentle stop**, for pumps that stop by themselves: when the reservoir is full, wait for flow to stop because the mechanical valve has closed, then switch the plug off. After a time limit, switch it off anyway.
- **Immediate stop:** low level, rest period, sensor loss, fault or maximum run time.

## 5. Protection

| Condition | Reaction |
| --- | --- |
| Level sensor lost or stale | Continue by the floats if possible, otherwise stop and report |
| Pump on, reservoir not full, no flow after a delay | With own dry-run protection only report. Otherwise stop, wait, retry a limited number of times, then lock until the user resets it |
| Maximum run time exceeded | Stop, then rest for the minimum off time |
| Off command sent, but the plug, flow or power still shows activity | Repeat the command, then raise an alert (lost message or welded relay contact) |
| Plug turned off unexpectedly | Record it, respect the minimum off time, then decide again |
| Sensors contradict each other | See section 3.4 |

Power readings may arrive late, so level and flow are the primary signals. Power is supporting evidence.

**If Home Assistant itself stops**, the integration cannot switch the pump off. Mitigations outside the integration:

- hardware dry-run protection in the converter or pump;
- plug set to stay off after a power failure;
- in active control, the integration switches the pump off when Home Assistant shuts down normally, except a guarded pump with its own dry-run protection. A guarded pump that stops by itself is switched on again after the restart;
- optionally (not implemented yet), a countdown in the plug that the integration keeps renewing while pumping, if the plug supports it. This must be tested on the real device.

## 6. Calculations

**Low water.** The integration, not the card, raises the alarm and closes consumers when the reservoir is empty, because the card runs only while somebody looks at it. The alarm is on at first, closing consumers is off.

**State of the pump.** "Enabled" means the switch is on. "Pumping" needs flow, or power above a threshold if there is no flow meter.

**Well yield.** Between two moments with the same water level, the volume pumped equals the volume that flowed in:

```text
yield = litres pumped between the two moments / elapsed time
```

This needs no well dimensions. Litres per metre of water column can then be learned from the fall in level during pumping, corrected for inflow. Gravel drains with a delay, so results are averaged over several cycles. Dimensions are only an optional first estimate.

**Stored volume.**

```text
usable = nominal volume * expected fill percentage     (first estimate)
stored = previous stored + inflow - outflow            (between 0 and usable)
```

The full float resets `stored` to `usable`; the empty float resets it to 0. A run from full to empty measures the real usable volume: outflow minus inflow. The median of recent valid runs replaces the first estimate. Runs with missing meter data are discarded. Until the first reset by a float, the value is unknown.

Water totals from the meter are preferred. If there is only a flow rate, it is integrated over time.

## 7. Entities provided by the integration

Per well:

- `sensor`: status and reason, 24 h maximum, effective start level, stored volume (if the diameter is known), water today, yield per day (phase 2)
- `binary_sensor`: pumping, problem
- `select`: control (off, monitor only, active), pumping mode
- `number`: start offset or start level, stop level, minimum spread, economy reserve
- `time`: rest start, rest end
- `button`: reset fault

Per reservoir:

- `sensor`: state (full, partial, empty, conflict), stored volume, inflow, outflow, measured usable volume (phase 2)
- `binary_sensor`: filling, problem
- for its outlet pump: status, water today, pumping, control, reset fault

Per place with more than one level sensor, a `switch` to ignore each of them. Entities that make no sense for a system are not created.

Status is a fixed set of keys with values as attributes, so the card can translate it. Rarely changed options, such as delays and limits, stay in the integration's options.

## 8. Card

From top to bottom, each part optional:

1. **Summary:** one sentence with the current state, plus weather, soil and rain.
2. **Cross-section**, by kind of system: a wide well that serves the garden, a well with a reservoir, or a tank with a downspout. The well shows the level with its start and stop lines. The two pipes have separate flow values and move only when water flows. Sprinklers and valves chosen in the card are drawn below, and a tap switches them. If water flows while none is open, it runs from a tap. Low water is red. The schedule is on a card of its own.
3. **Zones** (optional): tap to toggle, hold to start a timed cycle with a countdown.
4. **Consumption:** water and energy by period in one table.
5. **Settings:** collapsed by default, in three levels: `none`, `basic` (pumping mode, and ignoring a sensor while one is suspect; the default) and `all` (levels, rest period and control). A fault can be reset at every level.

Hiding settings keeps the card simple; it is not a security lock. A separate dashboard with the full settings is recommended. A panel of its own may come together with irrigation.

The reservoir is the main figure: the stored volume when known, otherwise full, partial or empty. "Filling" is based on inflow, never guessed from the floats. Tapping the well opens its history.

**Division of editing:** adding a system and choosing its sensors happens in Home Assistant's own dialogs. The card changes everyday settings by writing to the entities above.

The card is a dependency-free JavaScript module. It is translated into English and Slovak, follows the Home Assistant theme, and works at phone width. Showing ordinary sensors without the integration, without calculated values or control settings, is planned.

### 8.1 Irrigation card

The integration carries out the plan, because a card works only while somebody looks at it. Programs have a start, days, and minutes and an order for each zone. Zones with the same order run together. Pressure depends on the total flow, not on the number of zones, so the card compares the flow of zones that overlap with what the pump delivers. It warns and never forbids.

## 9. Migration from existing automations

1. Install the integration in **monitor only**. It logs what it would do and sends nothing.
2. Compare its decisions with the existing automations for several fill cycles.
3. Disable the old pump automations.
4. Switch control to **active**.

The old automations and the integration must never control the same switch at the same time.

## 10. Phases

1. **Done.** Integration: kinds of systems, thresholds, floats, contradictions, rest period, protection, monitor-only mode, stored volume, low water alarm, irrigation plan. Cards: summary, cross-section, notices, settings.
2. Yield, learning of the usable volume, automatic mode, card without the integration.
3. Mains top-up, consumption section, skipping irrigation by past rain, and irrigation from mains without a well.

The decision logic is a pure function of inputs and time, so every rule in section 4.4 and every protection can be tested without Home Assistant.

## 11. Open questions

- Does the converter have a start/stop input? It would be gentler than switching the supply.
- Plug model and how it is connected: does it support the off-after-power-failure setting and a countdown? How quickly does it report power?
- Is the plug rated for the converter's load and inrush current?
- What ends a zone cycle today: Home Assistant or the valve itself?
- Which float state means "full" and "empty" when a float loses its connection?
- Are the defaults for delays, minimum off time, starts per hour and minimum spread right for most wells?
