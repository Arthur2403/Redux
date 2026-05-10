export default function Tile({ value, onClick }) {
  if (!value) {
    return <div className="tile empty" />;
  }

  return (
    <button className="tile" onClick={onClick} type="button">
      {value}
    </button>
  );
}