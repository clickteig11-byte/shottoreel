const STATS = [
  { title: 'FROM $60 / REEL', sub: 'Pay per cut, zero retainers' },
  { title: '5 EDIT STYLES', sub: 'No copy-pasted feed look' },
  { title: 'REAL SOUND & FOLEY', sub: 'Beats, shutters & engine beds' },
  { title: '48HR TURNAROUND', sub: 'Built from iPhone lot shots' },
];

export function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="container stats-grid">
        {STATS.map((stat) => (
          <div className="stat-cell" key={stat.title}>
            <div className="stat-title">{stat.title}</div>
            <div className="stat-sub">{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
