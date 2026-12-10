const board = document.getElementById("board");

for (let i = 0; i < 81; i++) {
  const cell = document.createElement("div");

  cell.classList.add("cell");

  // マスの番号を表示する
  cell.textContent = i + 1;

  board.appendChild(cell);
}


const board = document.getElementById("board");

for (let i = 0; i < 81; i++) {
  const cell = document.createElement("div");

  cell.classList.add("cell");

  cell.textContent = i + 1;

  // 10番目のマスに金を置く
  if (i === 9) {
    cell.textContent = "金";
  }

  board.appendChild(cell);
}
