## 1. App Files And Structure

- [x] 1.1 Create `index.html` with the game shell, score display, phase title/message areas, drawing canvas, tool controls, ready controls, arbiter review area, and post-round controls.
- [x] 1.2 Create `styles.css` with responsive layouts for ready screens, active drawing, side-by-side judging, score tally, and compact mobile viewports.
- [x] 1.3 Create `script.js` and connect it from `index.html` as the only application script.

## 2. Game State And Round Flow

- [x] 2.1 Define the built-in simple concept prompt list (consisting of at least 100 concepts), cumulative score state, selected prompt, saved drawing snapshots, active player, and current phase.
- [x] 2.2 Implement phase rendering for Player 1 ready, Player 1 drawing, Player 2 ready, Player 2 drawing, arbiter ready, judging, and post-round states.
- [x] 2.3 Implement new-round setup that selects a random prompt, clears per-round drawings, resets the active canvas, and preserves cumulative scores.
- [x] 2.4 Ensure player ready screens do not reveal the prompt or active canvas before the ready control is used.

## 3. Drawing Canvas

- [x] 3.1 Initialize a white high-DPI canvas surface that stays visually stable across viewport sizes.
- [x] 3.2 Implement pointer-event drawing for mouse, pen, and touch input.
- [x] 3.3 Implement brush, eraser, and clear-canvas controls for the active drawing turn.
- [x] 3.4 Prevent drawing input outside an active timed player turn.

## 4. Timer And Drawing Capture

- [x] 4.1 Implement a 15-second countdown based on timestamps for each player drawing turn.
- [x] 4.2 Automatically end the active turn when the countdown reaches zero.
- [x] 4.3 Capture the completed canvas image with `canvas.toDataURL()` for the current player before moving to the next phase.

## 5. Arbiter Judging And Score

- [x] 5.1 Require arbiter readiness before showing either saved drawing.
- [x] 5.2 Render both completed player drawings side by side with clear player labels.
- [x] 5.3 Add winner controls that let the arbiter choose Player 1 or Player 2.
- [x] 5.4 Increment the selected player's cumulative tally and show the updated score on the post-round screen.
- [x] 5.5 Add an another-round control that starts a fresh prompt and drawing sequence while keeping the tally.

## 6. Manual Verification

- [x] 6.1 Open the local HTML app in a browser and verify the full Player 1, Player 2, arbiter, winner, and another-round flow.
- [x] 6.2 Verify both players receive the same prompt, each turn lasts 15 seconds, drawing stops after timeout, and scores persist between rounds.
- [x] 6.3 Verify brush, eraser, and clear-canvas controls work during active turns and are not usable outside active turns.
