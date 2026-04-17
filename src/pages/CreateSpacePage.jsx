import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabitStore } from '../hooks/useHabitStore';

export default function CreateSpacePage() {
  const navigate = useNavigate();
  const { createSpace } = useHabitStore();
  
  const [name, setName] = useState('');
  const [duration, setDuration] = useState(30);
  const [tasks, setTasks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Space name is required');
    
    const taskArray = tasks.split('\n').filter(t => t.trim());
    if (taskArray.length === 0) return alert('Please enter at least one task');

    const space = createSpace(name, duration, taskArray);
    navigate(`/space/${space.id}`);
  };

  return (
    <div className="container">
      <div className="fade-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>Create a New Space</h1>
        <p className="section-sub" style={{ marginBottom: '2rem' }}>Define your goals and the habits you want to build.</p>

        <form onSubmit={handleSubmit} className="card flex-col gap-lg">
          <div className="form-group">
            <label className="label">Tracker Name</label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g. Health & Fitness, Morning Routine" 
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="label">Duration (Days)</label>
            <div className="flex gap-sm">
              {[15, 30, 45].map(d => (
                <button
                  key={d}
                  type="button"
                  style={{
                    flex: 1,
                    padding: '0.8rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${duration === d ? 'var(--accent-primary)' : 'var(--border)'}`,
                    background: duration === d ? 'rgba(108, 99, 255, 0.1)' : 'var(--bg-surface)',
                    color: duration === d ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    transition: 'all var(--transition)'
                  }}
                  onClick={() => setDuration(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="label">Initial Tasks (Batch Add)</label>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
              Enter one task per line. You can add more later.
            </p>
            <textarea 
              className="input textarea"
              placeholder="Drink water&#10;Read 10 pages&#10;Meditate for 5 min"
              value={tasks}
              onChange={e => setTasks(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '0.8rem', fontSize: '1rem' }}>
            Generate Tracker Grid
          </button>
        </form>
      </div>
    </div>
  );
}
