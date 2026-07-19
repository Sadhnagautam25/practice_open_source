const PLAYER_X = "X";
const PLAYER_O = "O";
const DRAW = "draw";

const cells = Array.from(document.querySelectorAll(".cell"));
const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const playAgainBtn = document.getElementById("playAgainBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

let board = Array(9).fill("");
let currentPlayer = PLAYER_X;
let gameActive = true;
let winningCells = [];

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], pattern };
    }
  }
  return null;
}

function checkDraw() {
  return board.every((cell) => cell !== "");
}

function renderStatus() {
  if (!gameActive) {
    if (winningCells.length > 0) {
      statusEl.textContent = `Player ${currentPlayer} Wins!`;
    } else {
      statusEl.textContent = "It's a Draw!";
    }
  } else {
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function renderBoard() {
  cells.forEach((cell, index) => {
    const cellValue = board[index];
    cell.textContent = cellValue;
    
    // Accessibility labels
    if (cellValue === "") {
      cell.setAttribute("aria-label", `Cell ${index + 1} empty`);
      cell.classList.remove("filled");
    } else {
      cell.setAttribute("aria-label", `Cell ${index + 1} occupied by ${cellValue}`);
      cell.classList.add("filled");
    }
    
    // Winner highlight
    if (winningCells.includes(index)) {
      cell.classList.add("winner");
    } else {
      cell.classList.remove("winner");
    }
  });
}

function disableBoard() {
  boardEl.classList.add("board-disabled");
}

function enableBoard() {
  boardEl.classList.remove("board-disabled");
}

function showModal(result) {
  if (result === DRAW) {
    modalTitle.textContent = "🤝 Match Draw";
    modalMessage.textContent = "Nobody Wins";
  } else {
    modalTitle.textContent = "🏆 Congratulations!";
    modalMessage.textContent = `Player ${result} Wins!`;
  }
  modalOverlay.classList.add("active");
  // Set focus to play again button for accessibility
  setTimeout(() => playAgainBtn.focus(), 300);
}

function hideModal() {
  modalOverlay.classList.remove("active");
}

function makeMove(index) {
  if (!gameActive || board[index] !== "") {
    return;
  }

  board[index] = currentPlayer;
  
  const winResult = checkWinner();
  
  if (winResult) {
    gameActive = false;
    winningCells = winResult.pattern;
    renderBoard();
    renderStatus();
    disableBoard();
    setTimeout(() => showModal(winResult.winner), 500); // slight delay for polish
  } else if (checkDraw()) {
    gameActive = false;
    renderBoard();
    renderStatus();
    disableBoard();
    setTimeout(() => showModal(DRAW), 500);
  } else {
    currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
    renderBoard();
    renderStatus();
  }
}

function handleCellClick(event) {
  const index = Number(event.currentTarget.dataset.index);
  makeMove(index);
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = PLAYER_X;
  gameActive = true;
  winningCells = [];
  
  hideModal();
  enableBoard();
  renderBoard();
  renderStatus();
}

// Event Listeners
cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

resetBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);
closeModalBtn.addEventListener("click", hideModal);

// Initial Render
renderBoard();
renderStatus();
