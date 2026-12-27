![Logo](https://raw.githubusercontent.com/stanogustafik/garden-well-ha-lovelace-card/main/docs/logo.png)

# Garden Well Card

[Slovenská verzia](README.sk.md)

A Home Assistant dashboard card for wells, rainwater tanks and pumps. It shows a cross-section of the garden with live levels and flows, explains why the pump is on or off, and lets you tune the pumping.

![Card with a well, a reservoir and running pumps](docs/card.png)

The card needs the [Well Management integration](https://github.com/stanogustafik/Well-management-HA-custom-integration), which does all the measuring and deciding.

## Installation

Requires Home Assistant 2025.7 or newer.

1. Install the integration and add your water source to it.
2. In HACS, open the menu, choose **Custom repositories** and add this repository as a **Dashboard**.
3. Install **Garden Well Card** and reload the browser.
4. Edit a dashboard, choose **Add card** and pick **Garden Well Card**.

The card finds your systems by itself and draws a well, a well with a reservoir, or a rainwater tank.

## Options

All options are available in the visual editor.

| Option | Default | Description |
| --- | --- | --- |
| `title` | Garden | Heading of the card |
| `devices` | all | Device IDs of the wells and reservoirs to show |
| `sensors` | none | Entities shown under the title, such as temperature, soil moisture or rain |
| `consumers` | from the integration | Sprinklers and valves to draw: `switch`, `valve` or `input_boolean` entities |
| `consumer_tap` | `toggle` | What a tap on a consumer does: `toggle` opens or closes it, `details` shows its details |
| `settings` | `basic` | `none`, `basic` (pumping mode, and ignoring a suspect sensor) or `all` (also levels, rest period and control) |

```yaml
type: custom:garden-well-card
title: Garden
sensors:
  - sensor.garden_temperature
  - sensor.soil_moisture
  - binary_sensor.rain
consumers:
  - switch.lawn
  - valve.hedge
```

A good setup is this card with `basic` settings on the everyday dashboard, and a second one with `all` on a separate dashboard. Hiding settings is not a security lock: users can still change the entities elsewhere in Home Assistant.

## Irrigation card

The same download contains a second card, **Garden Irrigation Card**. It shows and changes the weekly irrigation plan of the integration.

![Irrigation card with a weekly plan](docs/irrigation.png)

1. In the integration, choose **Reconfigure**, add your sprinklers and valves, and turn on **Irrigation**.
2. Add the card **Garden Irrigation Card** to a dashboard.

```yaml
type: custom:garden-irrigation-card
```

It has two options: `title`, and `device` with the ID of an irrigation device if you have more than one.

- Tap a field of the week to change the program or to skip that day. A plus adds the day to the program. Nothing changes until you save.
- Each zone has an order and minutes. Hold plus or minus to change the minutes quickly, or type them. Zones with the same number in the order run together.
- Two weak zones may well run together. If zones need more water than the pump delivers, the card warns you but lets you save. It needs the flow of the zones, which the integration learns, and the flow of the pump, which you enter in the settings.
- A legend tells which color is which zone. While zones are open, their names stand out.
- If a program of today was stopped or did not start, the card says why at the top.
- If the stored water may not last for the next program, the card warns you. The program starts anyway and stops only when the water runs out. Zones that got no water come first next time.
- Past days show the litres, or why the program did not run.
- The integration carries out the plan, so the card does not have to be open.

## Good to know

- Pipes move only while water flows. A pump that is switched on but idle is shown as "on, idle".
- Tap the well, the reservoir or a pump to see its history and details.
- Tap a sprinkler or valve to open or close it, and hold it to see its details. The card has no timer: a valve stays open until something closes it.
- An open valve sprays while water flows. After a minute without flow it turns orange.
- If water flows while no consumer is open, it runs from the tap.
- When water is low, it turns red in the well or the reservoir. The integration decides when, and the alarm can be turned off for each of them.
- Enter the depth of the well in the integration, and the drawing is to scale and tells how far below ground the water is. This assumes that the level sensor sits at the bottom.
- The first five consumers are always visible, and a button shows the rest.
- The reservoir shows litres once the integration knows them, otherwise full, partly full or empty.
- If level sensors contradict each other, the card names the suspect and lets you ignore it until you repair it.
- The card is in English and Slovak and follows your Home Assistant language and theme.

Plans and background are in the [design document](docs/DESIGN.md).

## Development

There is no build step. Run the tests with `npm test`.
