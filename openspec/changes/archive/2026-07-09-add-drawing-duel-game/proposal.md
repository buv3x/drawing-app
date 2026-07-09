## Why

The project needs a complete first playable game loop for a simple drawing competition. The requested experience gives two local players equal timed drawing turns for the same prompt and lets an arbiter decide each round winner while the app keeps score.

## What Changes

- Add a hot-seat drawing duel game with two players and one arbiter.
- Randomly choose a simple concept word for each round.
- Give each player a ready gate before revealing the prompt and starting their 15-second drawing turn.
- Provide a black-and-white drawing canvas with brush, eraser, and clear-canvas controls.
- Preserve both players' drawings after their turns finish.
- Show the arbiter both drawings side by side and allow winner selection.
- Track cumulative wins across rounds and offer another round after judgment.

## Capabilities

### New Capabilities

- `drawing-duel-game`: Covers the local round flow, timed drawing turns, arbiter judging, and score tally for the drawing duel game.

### Modified Capabilities

None.

## Impact

- Affects the browser app's HTML structure, JavaScript game state and canvas interaction logic, and CSS layout/styling.
- No backend, network API, external persistence, or new runtime dependency is required.
