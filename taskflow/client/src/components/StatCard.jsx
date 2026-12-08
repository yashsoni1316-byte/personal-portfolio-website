export default function StatCard({ label, value, icon: Icon, tone = 'blue', progress }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        {Icon && (
          <span className={`stat-icon ${tone}`}>
            <Icon size={17} />
          </span>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {typeof progress === 'number' && (
        <div className="progress-track" aria-label={`${label}: ${progress}%`}>
          <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </div>
      )}
    </div>
  );
}
