const STATS = [
  { title: 'FROM $60 / REEL', sub: 'Pay per reel, zero retainers' },
  { title: '48HR TURNAROUND', sub: 'Cut & graded by senior editors' },
  { title: '9:16 + 4:5 CUTS', sub: 'Reels, Stories & Facebook Feed' },
  { title: 'ZERO CAMERA CREW', sub: 'Built from iPhone lot photos' },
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
