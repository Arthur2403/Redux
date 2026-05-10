import { useState } from 'react';

export default function TimerSetup({ timeLimit, onSetTime }) {
  const [value, setValue] = useState(timeLimit);

  const handleSubmit = (e) => {
    e.preventDefault();
    const seconds = Number(value);
    if (Number.isNaN(seconds) || seconds < 10) return;
    onSetTime(seconds);
  };

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <label>
        Час на гру (секунди)
        <input
          type="number"
          min="10"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <button type="submit">Задати таймер</button>
    </form>
  );
}