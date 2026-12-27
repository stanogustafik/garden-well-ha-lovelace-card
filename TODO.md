# To do

Nothing is planned for the next release yet.

## Ideas to think over

- Several cards in one module, so each dashboard shows only what it needs:
  - the current card;
  - a minimal card with only the animated drawing of the well and reservoir;
  - a minimal card with only the animated sprinklers;
  - an irrigation planner, see below.
- Irrigation as an optional part of the Well Management integration, which runs the schedule because a card runs only while somebody looks at it:
  - programs with a start time, days, and minutes for each zone; zones run one after another, or together if they have the same number in the order;
  - learn the flow of each zone while it runs alone, or let the user enter it; warn when zones that run together, also from two programs, need more than the pump can deliver, but do not forbid it;
  - do not start while it rains, while a soil moisture or rain sensor is on, when heavy rain is forecast within a number of hours, or when the stored water is not enough; each can be turned off;
  - stop a running program when it starts to rain;
  - close all valves after a restart, and never leave one open longer than planned;
  - an irrigation card that shows and edits the whole week.

Larger plans are in the [design document](docs/DESIGN.md#10-phases).

## Notes

- HACS shows the logo of an integration in its list, but always a generic icon for cards. The card's logo therefore appears only in its README.
