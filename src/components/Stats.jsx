export default function Stats({ stats }) {
  return (
    <div className="panel stats">
      <h3>Статистика</h3>
      <p>Змагальних ігор: {stats.competitiveGames}</p>
      <p>Перемог: {stats.wins}</p>
      <p>Поразок: {stats.losses}</p>
      <p>Найшвидший час: {stats.bestTime ?? '-' } c</p>
      <p>Найповільніший час: {stats.worstTime ?? '-' } c</p>
      <p>Середній час: {stats.averageTime} c</p>
    </div>
  );
}