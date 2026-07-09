## Context

The app will be a local browser game built with separate HTML, JavaScript, and CSS files. The game has three human roles sharing one device: Player 1, Player 2, and an arbiter. Each round chooses a simple prompt once, gives both players isolated 15-second drawing turns for that same prompt, then asks the arbiter to compare the saved drawings and select a winner.

There is no existing app code or capability spec, so implementation can establish the initial page structure, game state model, drawing canvas behavior, and visual styling from scratch.

## Goals / Non-Goals

**Goals:**

- Implement the complete round lifecycle described in `GameDescription.md`.
- Keep the experience local-only with no backend, accounts, persistence, or network calls.
- Use vanilla JavaScript with one HTML file, one CSS file, and one JavaScript file.
- Preserve each player's completed drawing as an image for later side-by-side judging.
- Keep the UI clear for handoff between players and the arbiter on a shared device.

**Non-Goals:**

- Multiplayer networking or separate-device play.
- Custom word entry, prompt difficulty settings, or prompt packs beyond a built-in simple list.
- Undo/redo, brush sizes, color palettes, save/export, or advanced drawing tools.
- Automated tests.

## Decisions

- Use a finite game phase state machine in JavaScript.
  - Rationale: The app has a strict sequence: round setup, Player 1 ready, Player 1 drawing, Player 2 ready, Player 2 drawing, arbiter ready, judging, and post-round decision. Explicit phases make rendering and button availability predictable.
  - Alternative considered: Multiple loosely connected event handlers that hide/show sections independently. That would be simpler initially but easier to put into an impossible UI state.

- Render one active drawing canvas and snapshot each finished drawing with `canvas.toDataURL()`.
  - Rationale: A single canvas keeps tool logic small, while image snapshots are enough for judging after each timed turn.
  - Alternative considered: Maintain two live canvases for both players. That adds duplicated drawing state without improving the hot-seat flow.

- Implement drawing with pointer events.
  - Rationale: Pointer events support mouse, pen, and touch with one path and fit a simple canvas game.
  - Alternative considered: Mouse-only events. They are easier but make touch devices poor targets for a drawing app.

- Use a small in-code prompt list and select from it randomly each round.
  - Rationale: The game only needs simple concepts, and a local list avoids setup screens or storage concerns.
  - Alternative considered: Arbiter-entered prompts. That gives flexibility but changes the requested random-word setup and adds privacy/handoff edge cases.

- Keep scores in memory for the current browser session.
  - Rationale: The requested tally is between rounds during play, not long-term persistence.
  - Alternative considered: `localStorage`. Persistence can surprise users when a later session starts with old scores.

## Risks / Trade-offs

- Timer precision may vary if the tab is backgrounded -> Keep the game local and visible during active turns; compute remaining time from timestamps rather than only decrementing a counter.
- Drawing on high-DPI screens can look blurry -> Scale the canvas backing store to device pixel ratio while preserving CSS dimensions.
- Players might see the prompt or prior drawing before their turn -> Use ready gates, clear role-specific screen text, and reset the active canvas before each turn.
- In-memory scores reset on refresh -> Accept this as a simple-session game trade-off and show scores clearly between rounds.
