import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header style={{
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '0.8rem 0'
    }}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-sm" style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
          <div style={{
            width: '24px', height: '24px', borderRadius: '6px',
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
          }}></div>
          HabitMastery
        </Link>
        <Link to="/create" className="btn btn-primary btn-sm">
          + New Space
        </Link>
      </div>
    </header>
  );
}
