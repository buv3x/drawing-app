const TURN_DURATION_MS = 15000;

const PROMPTS = [
  "Apple", "Anchor", "Airplane", "Acorn", "Apron", "Arrow", "Ball", "Banana",
  "Basket", "Beach", "Bear", "Bell", "Bicycle", "Bird", "Boat", "Book",
  "Boot", "Bottle", "Bridge", "Brush", "Bucket", "Butterfly", "Cake", "Camera",
  "Candle", "Car", "Carrot", "Castle", "Cat", "Chair", "Cheese", "Clock",
  "Cloud", "Coat", "Cookie", "Crown", "Cup", "Dog", "Door", "Drum",
  "Duck", "Envelope", "Eye", "Feather", "Fish", "Flag", "Flower", "Fork",
  "Frog", "Garden", "Gift", "Glasses", "Grapes", "Guitar", "Hammer", "Hat",
  "Heart", "House", "Ice Cream", "Island", "Jacket", "Key", "Kite", "Lamp",
  "Leaf", "Lemon", "Lighthouse", "Lock", "Map", "Moon", "Mountain", "Mug",
  "Mushroom", "Nest", "Octopus", "Orange", "Paintbrush", "Pants", "Pear", "Pencil",
  "Penguin", "Piano", "Pizza", "Plane", "Plant", "Pumpkin", "Rainbow", "Robot",
  "Rocket", "Sailboat", "Sandwich", "Scissors", "Shoe", "Snowman", "Spoon", "Star",
  "Sun", "Table", "Teapot", "Tent", "Tree", "Truck", "Umbrella", "Violin",
  "Watch", "Watermelon", "Window", "Wizard Hat", "Wrench", "Yarn", "Yo-Yo", "Zebra",
  "Backpack", "Bee", "Bread", "Cactus", "Compass", "Dinosaur", "Donut", "Elephant",
  "Fire", "Glove", "Helmet", "Ladder", "Mailbox", "Microphone", "Pillow", "Shell"
];

const phaseText = {
  player1Ready: {
    kicker: "Player 1",
    title: "Ready?",
    message: "Pass the device to Player 1.",
    action: "Player 1 Ready"
  },
  player2Ready: {
    kicker: "Player 2",
    title: "Ready?",
    message: "Pass the device to Player 2.",
    action: "Player 2 Ready"
  },
  arbiterReady: {
    kicker: "Arbiter",
    title: "Ready to judge?",
    message: "Pass the device to the arbiter.",
    action: "Arbiter Ready"
  }
};

const state = {
  phase: "player1Ready",
  round: 1,
  scores: { 1: 0, 2: 0 },
  selectedPrompt: "",
  activePlayer: 1,
  drawings: { 1: "", 2: "" },
  winner: null,
  tool: "brush",
  isPointerDown: false,
  lastPoint: null,
  drawingEnabled: false,
  timerFrame: 0,
  turnDeadline: 0,
  canvasWidth: 0,
  canvasHeight: 0
};

const elements = {
  roundCount: document.querySelector("#round-count"),
  playerOneScore: document.querySelector("#player-one-score"),
  playerTwoScore: document.querySelector("#player-two-score"),
  phaseKicker: document.querySelector("#phase-kicker"),
  phaseTitle: document.querySelector("#phase-title"),
  phaseMessage: document.querySelector("#phase-message"),
  readyPanel: document.querySelector("#ready-panel"),
  primaryAction: document.querySelector("#primary-action"),
  drawPanel: document.querySelector("#draw-panel"),
  promptText: document.querySelector("#prompt-text"),
  timerText: document.querySelector("#timer-text"),
  timerFill: document.querySelector("#timer-fill"),
  canvas: document.querySelector("#drawing-canvas"),
  brushTool: document.querySelector("#brush-tool"),
  eraserTool: document.querySelector("#eraser-tool"),
  clearCanvas: document.querySelector("#clear-canvas"),
  judgePanel: document.querySelector("#judge-panel"),
  judgePrompt: document.querySelector("#judge-prompt"),
  playerOneDrawing: document.querySelector("#player-one-drawing"),
  playerTwoDrawing: document.querySelector("#player-two-drawing"),
  resultPanel: document.querySelector("#result-panel"),
  winnerText: document.querySelector("#winner-text"),
  scoreSummary: document.querySelector("#score-summary"),
  anotherRound: document.querySelector("#another-round")
};

const context = elements.canvas.getContext("2d");

function pickPrompt() {
  return PROMPTS[Math.floor(Math.random() * PROMPTS.length)];
}

function startNewRound() {
  stopTimer();
  state.selectedPrompt = pickPrompt();
  state.drawings = { 1: "", 2: "" };
  state.activePlayer = 1;
  state.winner = null;
  state.drawingEnabled = false;
  state.phase = "player1Ready";
  render();
}

function render() {
  elements.roundCount.textContent = String(state.round);
  elements.playerOneScore.textContent = String(state.scores[1]);
  elements.playerTwoScore.textContent = String(state.scores[2]);

  renderPhaseCopy();
  renderPanels();
  renderTools();
}

function renderPhaseCopy() {
  if (phaseText[state.phase]) {
    const copy = phaseText[state.phase];
    elements.phaseKicker.textContent = copy.kicker;
    elements.phaseTitle.textContent = copy.title;
    elements.phaseMessage.textContent = copy.message;
    elements.primaryAction.textContent = copy.action;
    return;
  }

  if (state.phase === "player1Drawing" || state.phase === "player2Drawing") {
    elements.phaseKicker.textContent = `Player ${state.activePlayer}`;
    elements.phaseTitle.textContent = "Draw now";
    elements.phaseMessage.textContent = "The prompt is visible until the timer ends.";
    return;
  }

  if (state.phase === "judging") {
    elements.phaseKicker.textContent = "Arbiter";
    elements.phaseTitle.textContent = "Pick the winner";
    elements.phaseMessage.textContent = "Compare the two drawings for the same prompt.";
    return;
  }

  elements.phaseKicker.textContent = "Score";
  elements.phaseTitle.textContent = "Round complete";
  elements.phaseMessage.textContent = "The tally is updated for the next round.";
}

function renderPanels() {
  const isReadyPhase = Boolean(phaseText[state.phase]);
  const isDrawingPhase = state.phase === "player1Drawing" || state.phase === "player2Drawing";
  const isJudging = state.phase === "judging";
  const isResult = state.phase === "result";

  elements.readyPanel.hidden = !isReadyPhase;
  elements.drawPanel.hidden = !isDrawingPhase;
  elements.judgePanel.hidden = !isJudging;
  elements.resultPanel.hidden = !isResult;

  if (isDrawingPhase) {
    elements.promptText.textContent = state.selectedPrompt;
  }

  if (isJudging) {
    elements.judgePrompt.textContent = state.selectedPrompt;
    elements.playerOneDrawing.src = state.drawings[1];
    elements.playerTwoDrawing.src = state.drawings[2];
  }

  if (isResult) {
    elements.winnerText.textContent = `Player ${state.winner} wins the round.`;
    elements.scoreSummary.textContent = `Player 1: ${state.scores[1]} / Player 2: ${state.scores[2]}`;
  }
}

function renderTools() {
  const canUseTools = state.drawingEnabled;
  elements.brushTool.disabled = !canUseTools;
  elements.eraserTool.disabled = !canUseTools;
  elements.clearCanvas.disabled = !canUseTools;

  elements.brushTool.classList.toggle("is-active", state.tool === "brush");
  elements.eraserTool.classList.toggle("is-active", state.tool === "eraser");
  elements.brushTool.setAttribute("aria-pressed", String(state.tool === "brush"));
  elements.eraserTool.setAttribute("aria-pressed", String(state.tool === "eraser"));
}

function beginTurn(player) {
  state.activePlayer = player;
  state.phase = player === 1 ? "player1Drawing" : "player2Drawing";
  state.drawingEnabled = false;
  render();

  requestAnimationFrame(() => {
    setupCanvasSurface({ preserve: false });
    setTool("brush");
    state.drawingEnabled = true;
    renderTools();
    startTimer();
  });
}

function setupCanvasSurface({ preserve }) {
  const previousImage = preserve && elements.canvas.width > 0 ? elements.canvas.toDataURL("image/png") : "";
  const rect = elements.canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(320, Math.round(rect.width));
  const height = Math.max(214, Math.round(rect.height));

  state.canvasWidth = width;
  state.canvasHeight = height;
  elements.canvas.width = Math.round(width * dpr);
  elements.canvas.height = Math.round(height * dpr);
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.lineCap = "round";
  context.lineJoin = "round";
  clearCanvasSurface();

  if (previousImage) {
    const image = new Image();
    image.onload = () => context.drawImage(image, 0, 0, width, height);
    image.src = previousImage;
  }
}

function clearCanvasSurface() {
  context.save();
  context.globalCompositeOperation = "source-over";
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, state.canvasWidth || 960, state.canvasHeight || 640);
  context.restore();
}

function setTool(tool) {
  state.tool = tool;
  renderTools();
}

function canDraw() {
  return state.drawingEnabled && (state.phase === "player1Drawing" || state.phase === "player2Drawing");
}

function getPointerPosition(event) {
  const rect = elements.canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function drawLine(from, to) {
  context.save();
  context.globalCompositeOperation = "source-over";
  context.strokeStyle = state.tool === "eraser" ? "#ffffff" : "#111111";
  context.lineWidth = state.tool === "eraser" ? 28 : 6;
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
  context.restore();
}

function handlePointerDown(event) {
  if (!canDraw()) {
    return;
  }

  event.preventDefault();
  state.isPointerDown = true;
  elements.canvas.setPointerCapture(event.pointerId);
  const point = getPointerPosition(event);
  state.lastPoint = point;
  drawLine(point, point);
}

function handlePointerMove(event) {
  if (!state.isPointerDown || !state.lastPoint || !canDraw()) {
    return;
  }

  event.preventDefault();
  const current = getPointerPosition(event);
  drawLine(state.lastPoint, current);
  state.lastPoint = current;
}

function handlePointerUp(event) {
  state.isPointerDown = false;
  state.lastPoint = null;
  if (elements.canvas.hasPointerCapture(event.pointerId)) {
    elements.canvas.releasePointerCapture(event.pointerId);
  }
}

function startTimer() {
  stopTimer();
  state.turnDeadline = performance.now() + TURN_DURATION_MS;
  updateTimer(TURN_DURATION_MS);
  state.timerFrame = requestAnimationFrame(tickTimer);
}

function tickTimer(now) {
  const remaining = Math.max(0, state.turnDeadline - now);
  updateTimer(remaining);

  if (remaining <= 0) {
    finishTurn();
    return;
  }

  state.timerFrame = requestAnimationFrame(tickTimer);
}

function updateTimer(remainingMs) {
  const seconds = Math.ceil(remainingMs / 100) / 10;
  const ratio = Math.max(0, Math.min(1, remainingMs / TURN_DURATION_MS));
  elements.timerText.textContent = seconds.toFixed(1);
  elements.timerFill.style.transform = `scaleX(${ratio})`;
}

function stopTimer() {
  if (state.timerFrame) {
    cancelAnimationFrame(state.timerFrame);
    state.timerFrame = 0;
  }
}

function finishTurn() {
  if (!canDraw()) {
    return;
  }

  stopTimer();
  state.drawingEnabled = false;
  state.isPointerDown = false;
  state.lastPoint = null;
  state.drawings[state.activePlayer] = elements.canvas.toDataURL("image/png");

  if (state.activePlayer === 1) {
    state.phase = "player2Ready";
  } else {
    state.phase = "arbiterReady";
  }

  render();
}

function chooseWinner(player) {
  state.winner = player;
  state.scores[player] += 1;
  state.phase = "result";
  render();
}

function advanceFromReady() {
  if (state.phase === "player1Ready") {
    beginTurn(1);
    return;
  }

  if (state.phase === "player2Ready") {
    beginTurn(2);
    return;
  }

  if (state.phase === "arbiterReady") {
    state.phase = "judging";
    render();
  }
}

elements.primaryAction.addEventListener("click", advanceFromReady);
elements.brushTool.addEventListener("click", () => setTool("brush"));
elements.eraserTool.addEventListener("click", () => setTool("eraser"));
elements.clearCanvas.addEventListener("click", () => {
  if (canDraw()) {
    clearCanvasSurface();
  }
});
elements.canvas.addEventListener("pointerdown", handlePointerDown);
elements.canvas.addEventListener("pointermove", handlePointerMove);
elements.canvas.addEventListener("pointerup", handlePointerUp);
elements.canvas.addEventListener("pointercancel", handlePointerUp);
document.querySelectorAll(".winner-button").forEach((button) => {
  button.addEventListener("click", () => chooseWinner(Number(button.dataset.winner)));
});
elements.anotherRound.addEventListener("click", () => {
  state.round += 1;
  startNewRound();
});

window.addEventListener("resize", () => {
  if (state.phase === "player1Drawing" || state.phase === "player2Drawing") {
    setupCanvasSurface({ preserve: true });
  }
});

startNewRound();
