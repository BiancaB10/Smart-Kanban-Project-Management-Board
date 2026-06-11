// Configuration used to render the board summary cards consistently.
const statsConfig = [
  { key: 'total', label: 'Total Tasks', accent: 'Slate' },
  { key: 'completed', label: 'Completed Tasks', accent: 'Emerald' },
  { key: 'highPriority', label: 'High Priority', accent: 'Amber' },
  { key: 'overdue', label: 'Overdue Tasks', accent: 'Crimson' },
];

/**
 * Displays a compact overview of board performance indicators.
 */
const StatsPanel = ({ stats }) => (
  <section className="stats-panel" aria-label="Board statistics">
    {statsConfig.map((item) => (
      <article key={item.key} className="stat-card">
        <span className="stat-label">{item.label}</span>
        <strong>{stats[item.key]}</strong>
        <small className="stat-accent">{item.accent}</small>
      </article>
    ))}
  </section>
);

export default StatsPanel;
