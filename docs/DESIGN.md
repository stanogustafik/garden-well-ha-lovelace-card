# Design: well, reservoir and irrigation management

Status: approved. Phase 1 is implemented; section 10 lists what is still open.

This document covers two repositories:

| Repository | Role |
| --- | --- |
| `Well-management-HA-custom-integration` | Measures, decides and protects the pump. Works without the card. |
| `garden-well-ha-lovelace-card` (this one) | Shows the system and lets the user tune it. Contains no control logic. |

They are installed separately through HACS. The integration's entities are the contract between them.

## 1. Goals

- Manage any mix of wells and reservoirs, from a strong well to one that runs dry in summer.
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
- **Submersible pump:** a Zigbee smart plug switches the mains supply of a frequency converter, which drives the pump.
- **Reservoir:** 2,000 l nominal, about 80–90 % usable. Two float sensors report "full" and "empty". A separate mechanical float valve closes the inlet when the reservoir is completely full, and the converter is then expected to stop the pump.
- **Current rules:** start above the 24 h maximum level minus 0.5 m, stop below 4.5 m, start only between 01:00 and 23:00.

Two gaps in the current rules that the integration must close:

1. The time and start-level conditions only apply when the plug is off. If the plug stays on, the converter can restart the pump at any time, including during the rest period.
2. If the 24 h maximum falls below 5.0 m, the start level drops below the stop level.

## 3. Model

- **Well:** pump switch (required); level, flow, water total, power and energy sensors (optional).
- **Reservoir:** full float, empty float or a continuous level sensor; nominal volume; expected fill percentage; outlet flow; outlet pump.
- **Irrigation (optional, later):** zones, cycle lengths, schedule, rain and soil sensors.

A well fills one reservoir. A reservoir can be filled by several wells. Features whose sensors are missing are hidden, not shown as errors.

## 4. Pump control

### 4.1 Start and stop levels

| Strategy | Start | Stop | For |
| --- | --- | --- | --- |
| Fixed | Fixed level | Fixed level | Strong wells |
| Adaptive | 24 h maximum − offset | Fixed level | Weak or seasonal wells |
| Timed | After a rest time | After a run time | Wells without a level sensor |

For the adaptive strategy:

```text
start_level = max(max_24h - start_offset, stop_level + min_spread)
```

If `start_level` is above `max_24h`, the well has not recovered enough. The pump stays off and the state is "well too low". A start needs the level to stay above the threshold for a set time, so sensor noise does not trigger it. The 24 h maximum survives a Home Assistant restart.

### 4.2 Rest period

An optional daily window, 23:00–01:00 in the reference installation, in local time. At its start the integration switches the pump **off**; it does not merely block new starts. The recovery measured in this window supports the yield estimate.

### 4.3 Pumping modes

| Mode | Behaviour |
| --- | --- |
| Economy | Starts only below a chosen reserve, optionally only while a chosen entity is on (a schedule or a solar surplus) |
| Normal | Fills whenever the reservoir is not full and the well has enough water |
| Maximum | Starts as soon as the level is `min_spread` above the stop level. Water flows into a low well faster, so this gets the most out of a weak one |

An optional automatic selection picks the mode from the stored volume and the well yield. No mode overrides the stop level, the rest period or a protection.

### 4.4 Order of decisions

The first matching rule wins:

1. Control is off: do nothing. In monitor only, the rules below are evaluated and logged, but no command is sent.
2. A fault is active: off.
3. A required sensor is unavailable: off after a short grace period.
4. Level is below the stop level: off.
5. Rest period: off.
6. Reservoir is full: off, using the gentle stop below.
7. Pump is running: keep running until a rule above applies or the maximum run time is reached.
8. Mode, start level, minimum off time and starts-per-hour limit all allow it: on.
9. Otherwise: wait and report which condition is missing.

### 4.5 Switching the converter's supply

- Enforce a minimum off time and a maximum number of starts per hour.
- **Gentle stop:** when the full float trips, wait for flow to stop because the mechanical valve has closed, then switch the plug off. After a time limit, switch it off anyway.
- **Immediate stop:** low level, rest period, sensor loss, fault or maximum run time.

## 5. Protection

| Condition | Reaction |
| --- | --- |
| Level sensor lost or stale | Stop and report |
| Pump on, reservoir not full, no flow after a delay | Stop, wait, retry a limited number of times, then lock until the user resets it |
| Maximum run time exceeded | Stop, then rest for the minimum off time |
| Off command sent, but the plug, flow or power still shows activity | Repeat the command, then raise an alert (lost message or welded relay contact) |
| Plug turned off unexpectedly | Record it, respect the minimum off time, then decide again |
| Both floats contradict each other | Stop and report |

Power readings may arrive late, so level and flow are the primary signals. Power is supporting evidence.

**If Home Assistant itself stops**, the integration cannot switch the pump off. Mitigations outside the integration:

- hardware dry-run protection in the converter or pump;
- plug set to stay off after a power failure;
- in active control, the integration switches the pump off when Home Assistant shuts down normally;
- optionally (not implemented yet), a countdown in the plug that the integration keeps renewing while pumping, if the plug supports it. This must be tested on the real device.

## 6. Calculations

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

- `sensor`: status and reason, 24 h maximum, effective start level, water today, yield per day (phase 2)
- `binary_sensor`: pumping, problem
- `select`: pumping mode, control (off, monitor only, active)
- `number`: start offset or start level, stop level, minimum spread, economy reserve
- `time`: rest start, rest end
- `button`: reset fault

Per reservoir:

- `sensor`: state (full, partial, empty), stored volume, inflow, outflow, measured usable volume (phase 2)
- `binary_sensor`: filling

Status is a fixed set of keys with values as attributes, so the card can translate it. Rarely changed options, such as delays and limits, stay in the integration's options.

## 8. Card

From top to bottom, each part optional:

1. **Summary:** one sentence with the current state, plus weather, soil and rain.
2. **Cross-section:** well, pump, reservoir, outlet pump and sprinklers. The well shows the level with its start and stop lines. The two pipes have separate flow values and move only when water flows.
3. **Zones** (optional): tap to toggle, hold to start a timed cycle with a countdown.
4. **Consumption:** water and energy by period in one table.
5. **Settings:** collapsed by default; mode, levels, rest period and control state.

The reservoir is the main figure: the stored volume when known, otherwise full, partial or empty. "Filling" is based on inflow, never guessed from the floats. Tapping the well opens its history.

**Division of editing:** adding a well or reservoir and choosing its sensors happens in Home Assistant's own dialogs. The card changes everyday settings by writing to the entities above.

The card is a dependency-free JavaScript module. It is translated into English and Slovak, follows the Home Assistant theme, and works at phone width. Showing ordinary sensors without the integration, without calculated values or control settings, is planned.

## 9. Migration from existing automations

1. Install the integration in **monitor only**. It logs what it would do and sends nothing.
2. Compare its decisions with the existing automations for several fill cycles.
3. Disable the old pump automations.
4. Switch control to **active**.

The old automations and the integration must never control the same switch at the same time.

## 10. Phases

1. **Done.** Integration: wells and reservoirs, thresholds, rest period, protection, monitor-only mode, stored volume. Card: summary, cross-section, settings.
2. Yield, learning of the usable volume, automatic mode, card without the integration.
3. Consumption section, and irrigation zones and schedule as an optional module.

The decision logic is a pure function of inputs and time, so every rule in section 4.4 and every protection can be tested without Home Assistant.

## 11. Open questions

- Converter model: does it have dry-run protection and a start/stop input? A start/stop input would be gentler than switching the supply.
- Plug model and how it is connected: does it support the off-after-power-failure setting and a countdown? How quickly does it report power?
- Is the plug rated for the converter's load and inrush current?
- What ends a zone cycle today: Home Assistant or the valve itself?
- Which float state means "full" and "empty" when a float loses its connection?
- Are the defaults for delays, minimum off time, starts per hour and minimum spread right for most wells?
