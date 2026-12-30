<p align="center">
  <img src="docs/logo.png" width="128" alt="Zapny Well Card">
</p>

<h1 align="center">Zapny Well Card</h1>

<p align="center">
  English · <a href="README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <a href="https://github.com/zapny-ha/zapny-well-card/releases"><img src="https://img.shields.io/github/v/release/zapny-ha/zapny-well-card" alt="Release"></a>
</p>

**Zapny Well Card** is a Home Assistant dashboard card for wells, rainwater tanks and pumps. It shows a cross-section of the garden with live levels and flows, explains why the pump is on or off, and lets you tune the pumping.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/card-light.png">
  <img src="docs/card.png" width="404" alt="Card with a well, a reservoir and running pumps">
</picture>

The card needs the [Zapny Well integration](https://github.com/zapny-ha/zapny-well), which does all the measuring and deciding.

## Installation

Requires Home Assistant 2025.7 or newer.

1. Install the integration and add your water source to it.
2. Go to **Settings → Marketplace**, select **Add from link** and enter `https://github.com/zapny-ha/zapny-well-card`.
3. Install **Zapny Well Card** and reload the browser.
4. Edit a dashboard, choose **Add card** and pick **Zapny Well Card**.

On Home Assistant 2026.10 or older, add the same link in HACS under **Custom repositories**, type **Dashboard**.

The card finds your systems by itself and draws a well, a well with a reservoir, or a rainwater tank.

Dashboards made with version 0.6 or older keep working: the former types `custom:garden-well-card` and `custom:garden-irrigation-card` are still accepted. If you add resources by hand, the file is now called `zapny-well-card.js`.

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
type: custom:zapny-well-card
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

The same download contains a second card, **Zapny Irrigation Card**. It shows and changes the weekly irrigation plan of the integration.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/irrigation-light.png">
  <img src="docs/irrigation.png" width="404" alt="Irrigation card with a weekly plan">
</picture>

1. In the integration, choose **Reconfigure**, add your sprinklers and valves, and turn on **Irrigation**.
2. Add the card **Zapny Irrigation Card** to a dashboard.

```yaml
type: custom:zapny-irrigation-card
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
- The accent color can be changed in your theme with `zapny-theme-accent`.
- The card is in English and Slovak and follows your Home Assistant language and theme.

Plans and background are in the [design document](docs/DESIGN.md).

## Development

There is no build step. Run the tests with `npm test`.

## Support

- Bugs and ideas: [Issues](https://github.com/zapny-ha/zapny-well-card/issues)
- Please include the versions of Home Assistant and of this add-on, and the log from **Settings → System → Logs**.

---
<sub>Zapny is an independent project and is not affiliated with Home Assistant or Nabu Casa.</sub>
