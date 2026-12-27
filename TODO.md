# To do

## Next release

- [ ] Show water consumers, such as sprinklers and valves.
  - Let the user choose them in the card editor, each a `switch`, `valve` or `input_boolean` entity.
  - Draw each one at the outlet pipe with its name. It sprays while it is open and water flows; open without flow looks different.
  - Tapping it opens its details. Switching, timers and a schedule belong to the irrigation phase.
- [ ] Explain in the card that a reserve of 0 L in the economy mode means no limit.

Larger plans are in the [design document](docs/DESIGN.md#10-phases).

## Notes

- HACS shows the logo of an integration in its list, but always a generic icon for cards. The card's logo therefore appears only in its README.
