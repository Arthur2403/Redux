export default function Controls({
  onShuffle,
  onAutoSolve,
  onReset,
  disabled,
}) {
  return (
    <div className="controls">
      <button
        type="button"
        onClick={onShuffle}
        disabled={disabled}
      >
        Перемішати і почати
      </button>

      <button
        type="button"
        onClick={onAutoSolve}
        disabled={disabled}
      >
        Розв’язати комп’ютером
      </button>

      <button
        type="button"
        onClick={onReset}
      >
        Скинути гру
      </button>
    </div>
  );
}