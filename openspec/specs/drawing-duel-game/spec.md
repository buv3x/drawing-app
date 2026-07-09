# drawing-duel-game

## Purpose

Defines the local hot-seat drawing duel game flow, including prompt selection, timed player turns, drawing tools, arbiter judging, and in-session score tally.

## Requirements

### Requirement: Round Prompt Selection
The system SHALL choose one random simple concept prompt at the start of each round and use that same prompt for both player drawing turns.

#### Scenario: New round chooses a prompt
- **WHEN** a new round begins
- **THEN** the system selects one prompt from a built-in list of simple drawable concepts

#### Scenario: Same prompt is used for both players
- **WHEN** Player 1 and Player 2 take their drawing turns in the same round
- **THEN** both players are shown the same selected prompt

### Requirement: Role Handoff Gates
The system SHALL require each player and the arbiter to confirm readiness before showing role-specific round content.

#### Scenario: Player prompt is hidden until ready
- **WHEN** a player's turn is waiting to start
- **THEN** the system shows a ready control without revealing the prompt or active canvas

#### Scenario: Arbiter review waits for readiness
- **WHEN** both player turns are complete
- **THEN** the system waits for arbiter readiness before showing the side-by-side drawings

### Requirement: Timed Player Drawing Turns
The system SHALL provide each player with a 15-second drawing turn and end drawing automatically when time expires.

#### Scenario: Timer starts with drawing turn
- **WHEN** a player confirms readiness for their turn
- **THEN** the system reveals the prompt, shows a blank canvas, and starts a 15-second countdown

#### Scenario: Drawing stops at timeout
- **WHEN** the countdown reaches zero
- **THEN** the system prevents further drawing for that player's turn and saves the completed drawing

### Requirement: Black And White Drawing Tools
The system SHALL provide a simple black-and-white canvas with brush, eraser, and clear-canvas controls during active drawing turns.

#### Scenario: Player draws with brush
- **WHEN** the brush tool is selected and the player drags on the canvas
- **THEN** the system draws black strokes on a white background

#### Scenario: Player erases strokes
- **WHEN** the eraser tool is selected and the player drags over existing strokes
- **THEN** the system restores those canvas areas to white

#### Scenario: Player clears canvas
- **WHEN** the player activates the clear-canvas control during an active turn
- **THEN** the system resets the entire active canvas to a blank white drawing surface

### Requirement: Arbiter Winner Selection
The system SHALL show both completed drawings side by side to the arbiter and allow the arbiter to select Player 1 or Player 2 as the round winner.

#### Scenario: Arbiter sees both drawings
- **WHEN** the arbiter confirms readiness after both turns are complete
- **THEN** the system displays Player 1's saved drawing and Player 2's saved drawing side by side with player labels

#### Scenario: Arbiter selects winner
- **WHEN** the arbiter selects Player 1 or Player 2 as winner
- **THEN** the system records that player as the winner of the round

### Requirement: Score Tally And Repeat Rounds
The system SHALL keep a cumulative in-session win tally and offer to start another round after each winner is selected.

#### Scenario: Winner increments tally
- **WHEN** the arbiter selects a winner for the round
- **THEN** the system increments that player's cumulative win count and displays the current tally

#### Scenario: Players start another round
- **WHEN** the post-round screen is shown and users choose another round
- **THEN** the system starts a fresh round with a newly selected prompt while preserving the cumulative tally
