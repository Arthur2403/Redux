import Tile from './Tile';

export default function Board({ board, onTileClick }) {
  return (
    <div className="board">
      {board.map((value, index) => (
        <Tile key={index} value={value} onClick={() => onTileClick(index)} />
      ))}
    </div>
  );
}