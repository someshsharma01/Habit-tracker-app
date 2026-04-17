import { Link } from 'react-router-dom';
import { useHabitStore } from '../hooks/useHabitStore';
import { spaceCompletionPercent } from '../utils/habitStore';

export default function HomePage() {
  const { spaces } = useHabitStore();

  if (spaces.length === 0) {
    return (
      <div className="container">
        <div className="empty-state fade-up">
          <div className="empty-icon">🚀</div>
          <h2 className="empty-title">Ready to build good habits?</h2>
          <p className="empty-sub">Create your first habit tracker space to start tracking your daily progress locally.</p>
          <Link to="/create" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            + Create a Space
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container fade-up">
      <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="section-title">Your Trackers</h1>
          <p className="section-sub">Pick up where you left off</p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.5rem'
      }}>
        {spaces.map((space) => {
          const percent = spaceCompletionPercent(space);
          return (
            <Link key={space.id} to={`/space/${space.id}`} className="card flex-col gap-sm" style={{ textDecoration: 'none' }}>
              <div className="flex items-center justify-between">
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{space.name}</h3>
                <span className="badge badge-purple">{space.duration} Days</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Started: {new Date(space.startDate).toLocaleDateString()}
              </p>
              
              <div style={{ marginTop: '1rem' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Overall Progress</span>
                  <span style={{ fontWeight: 600, color: 'var(--accent-green)' }}>{percent}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${percent}%` }}></div>
                </div>
              </div>
              
              <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {space.tasks.length} Habits Tracked
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
