# Garden Well Card

[Slovenská verzia](README.sk.md)

A Home Assistant dashboard card for wells, pumps and reservoirs. It shows a cross-section of the garden with live levels and flows, explains why the pump is on or off, and lets you tune the pumping.

![Card with a well, a reservoir and running pumps](docs/card.png)

The card needs the [Well Management integration](https://github.com/stanogustafik/Well-management-HA-custom-integration), which does all the measuring and deciding.

## Installation

Requires Home Assistant 2025.7 or newer.

1. Install the integration and add a reservoir and a well to it.
2. In HACS, open the menu, choose **Custom repositories** and add this repository as a **Dashboard**.
3. Install **Garden Well Card** and reload the browser.
4. Edit a dashboard, choose **Add card** and pick **Garden Well Card**.

The card finds your wells by itself.

## Options

All options are available in the visual editor.

| Option | Default | Description |
| --- | --- | --- |
| `title` | Garden | Heading of the card |
| `devices` | all wells | Device IDs of the wells to show |
| `sensors` | none | Entities shown under the title, such as temperature, soil moisture or rain |
| `show_settings` | `true` | Show the collapsible settings |

```yaml
type: custom:garden-well-card
title: Garden
sensors:
  - sensor.garden_temperature
  - sensor.soil_moisture
  - binary_sensor.rain
```

## Good to know

- Pipes move only while water flows. A pump that is switched on but idle is shown as "on, idle".
- Tap the well, the reservoir or a pump to see its history and details.
- The reservoir shows litres once the integration knows them, otherwise full, partly full or empty.
- The card is in English and Slovak and follows your Home Assistant language and theme.

Plans and background are in the [design document](docs/DESIGN.md).

## Development

There is no build step. Run the tests with `npm test`.
