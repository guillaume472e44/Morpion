const displayStatus = document.querySelector(".game_status");

const game = {
  isActive: true,
  gameStatus: 1,
  currentPlayer: "X",
  current: ["", "", "", "", "", "", "", "", ""],
  winningCombinations: [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ],
  displayMsg() {
    if (this.gameStatus === 1) {
      displayStatus.textContent = `Au tour de  ${this.currentPlayer}`;
    } else if (this.gameStatus === -1) {
      displayStatus.textContent = `${this.currentPlayer} a gagné !`;
    } else {
      displayStatus.textContent = "Match Nul !";
    }
  },
  togglePlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  },
};

game.displayMsg();

const cells = document.querySelectorAll(".square");
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
function handleCellClick(e) {
  const clickedCell = Number(e.target.getAttribute("data-index"));
  if (game.current[clickedCell] !== "" || !game.isActive) {
    return;
  }
  game.current[clickedCell] = game.currentPlayer;
  e.target.textContent = game.currentPlayer;

  game.togglePlayer();
  game.displayMsg();

  checkResults();
}

function checkResults() {
  for (let i = 0; i < game.winningCombinations.length; i++) {
    const [a, b, c] = game.winningCombinations[i];

    if (
      game.current[a] &&
      game.current[a] === game.current[b] &&
      game.current[a] === game.current[c]
    ) {
      game.isActive = false;
      game.gameStatus = -1;
      game.currentPlayer = game.current[a];
      game.displayMsg();
    }
  }

  if (game.current.every((val) => val !== "")) {
    game.isActive = false;
    game.gameStatus = 0;
    game.displayMsg();
  }
}

const restartBtn = document.querySelector("button");
restartBtn.addEventListener("click", restartGame);
function restartGame() {
  game.isActive = true;
  game.gameStatus = 1;
  game.currentPlayer = "X";
  game.current = ["", "", "", "", "", "", "", "", ""];
  cells.forEach((cell) => (cell.textContent = ""));
  game.displayMsg();
}
