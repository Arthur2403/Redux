const SIZE = 4;
function isSolvable(board) {
  const inversions = getInversions(board);
  const emptyIndex = board.indexOf(EMPTY);
  const emptyRowFromBottom = SIZE - Math.floor(emptyIndex / SIZE);

  if (SIZE % 2 === 0) {
    return emptyRowFromBottom % 2 === 0 ? inversions % 2 === 1 : inversions % 2 === 0;
  }

  return inversions % 2 === 0;
}

export function shuffleBoard() {
  let board = createSolvedBoard();

  do {
    board = [...board].sort(() => Math.random() - 0.5);
  } while (!isSolvable(board) || isSolved(board));

  return board;
}

export function isSolved(board) {
  const solved = createSolvedBoard();
  return board.every((v, i) => v === solved[i]);
}

export function getMovableIndices(board) {
  const emptyIndex = board.indexOf(EMPTY);
  const row = Math.floor(emptyIndex / SIZE);
  const col = emptyIndex % SIZE;
  const result = [];

  if (row > 0) result.push(emptyIndex - SIZE);
  if (row < SIZE - 1) result.push(emptyIndex + SIZE);
  if (col > 0) result.push(emptyIndex - 1);
  if (col < SIZE - 1) result.push(emptyIndex + 1);

  return result;
}

export function moveTile(board, tileIndex) {
  const emptyIndex = board.indexOf(EMPTY);
  const movable = getMovableIndices(board);
  if (!movable.includes(tileIndex)) return board;

  const next = [...board];
  [next[tileIndex], next[emptyIndex]] = [next[emptyIndex], next[tileIndex]];
  return next;
}

export function getAutoSolveMoves(board) {
  return [createSolvedBoard()];
}