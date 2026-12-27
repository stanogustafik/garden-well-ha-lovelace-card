# To do

## Next release

- [ ] Add a logo, shared by the integration and the card. Chosen design: a drop with a cross-section of a well, [docs/logo.svg](docs/logo.svg).
  - Integration: `icon.png` and `icon@2x.png` in `custom_components/well_management/brand/`. Home Assistant shows them from version 2026.3.
  - Both repositories: show the logo at the top of the English and the Slovak README.
  - HACS: make the logo appear in the store too. Check first where HACS takes images from, for integrations and for cards.
- [ ] Make it obvious which part the setup dialog is asking about.
  - Name the sections after their part: "Water level in the well", "Well pump", "Water level in the reservoir", "Pump behind the reservoir".
  - Show the step number in the title, such as "Well (step 2 of 6)". The number of steps depends on the kind of system and the chosen sensors.
  - Show only help texts that concern the part, so nothing about wells in the reservoir step.

Larger plans are in the [design document](docs/DESIGN.md#10-phases).
