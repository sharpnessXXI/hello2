const board = document.getElementById("board");

for (let i = 0; i < 81; i++) {
  const cell = document.createElement("div");

  cell.classList.add("cell");

  // マスの番号を表示する
  cell.textContent = i + 1;

  board.appendChild(cell);
}
