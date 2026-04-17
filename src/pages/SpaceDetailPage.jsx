import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useHabitStore } from '../hooks/useHabitStore';
import { generateDateRange } from '../utils/habitStore';

export default function SpaceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSpace, toggleCompletion, addTasksToSpace, deleteSpace } = useHabitStore();
  const space = getSpace(id);

  const [newTaskInput, setNewTaskInput] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  if (!space) {
    return <div className="container">Space not found.</div>;
  }

  // Generate date headings dynamically whenever space loads
  const dates = useMemo(() => generateDateRange(space.startDate, space.duration), [space.startDate, space.duration]);

  const handleToggle = (taskId, date, currentVal) => {
    toggleCompletion(space.id, taskId, date, currentVal);
  };

  const handleAddTasks = (e) => {
    e.preventDefault();
    const taskArray = newTaskInput.split('\n').filter(t => t.trim());
    if (taskArray.length > 0) {
      addTasksToSpace(space.id, taskArray);
      setNewTaskInput('');
      setShowAddModal(false);
    }
  };

  const handleDeleteSpace = () => {
    if (window.confirm('Are you sure you want to delete this space? All progress will be lost.')) {
      deleteSpace(space.id);
      navigate('/');
    }
  };

  return (
    <div className="container fade-up flex-col gap-lg">
      <div className="flex items-center justify-between flex-wrap gap-md">
        <div>
          <h1 className="section-title">{space.name}</h1>
          <p className="section-sub">
            Started {new Date(space.startDate).toLocaleDateString()} • {space.duration} Days
          </p>
        </div>
        <div className="flex gap-sm">
          <Link to={`/space/${space.id}/dashboard`} className="btn btn-ghost btn-sm">
            📊 View Dashboard
          </Link>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowAddModal(!showAddModal)}>
            + Add Tasks
          </button>
        </div>
      </div>

      {showAddModal && (
        <form onSubmit={handleAddTasks} className="card flex-col gap-sm">
          <label className="label">Batch Add Tasks (One per line)</label>
          <textarea 
            className="input textarea" 
            style={{ minHeight: '80px' }}
            value={newTaskInput}
            onChange={e => setNewTaskInput(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-sm">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAddModal(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-sm">Add Tasks</button>
          </div>
        </form>
      )}

      {/* Main Tracker Grid Container */}
      <div className="card" style={{ padding: 0, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr>
              <th style={{ 
                position: 'sticky', left: 0, zIndex: 20, 
                background: 'var(--bg-card)', 
                padding: '1rem', 
                textAlign: 'left', 
                borderBottom: '1px solid var(--border)',
                borderRight: '1px solid var(--border)',
                minWidth: '200px'
              }}>
                Habit
              </th>
              {dates.map((d, index) => (
                <th key={d} style={{ 
                  padding: '1rem 0.5rem', 
                  textAlign: 'center', 
                  borderBottom: '1px solid var(--border)',
                  minWidth: '40px',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)'
                }}>
                  <div style={{ color: 'var(--accent-secondary)' }}>Day</div>
                  <div>{index + 1}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {space.tasks.map(task => (
              <tr key={task.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ 
                  position: 'sticky', left: 0, zIndex: 10, 
                  background: 'var(--bg-card)', 
                  padding: '1rem', 
                  borderRight: '1px solid var(--border)',
                  fontWeight: 500
                }}>
                  {task.name}
                </td>
                {dates.map(date => {
                  const isDone = !!task.completions[date];
                  return (
                    <td key={date} style={{ textAlign: 'center', padding: '0.5rem' }}>
                      <button 
                        onClick={() => handleToggle(task.id, date, isDone)}
                        title={`Toggle ${task.name} on ${date}`}
                        style={{
                          width: '24px', height: '24px',
                          borderRadius: '4px',
                          border: `1.5px solid ${isDone ? 'var(--accent-green)' : 'var(--border)'}`,
                          background: isDone ? 'rgba(34, 211, 160, 0.15)' : 'transparent',
                          color: isDone ? 'var(--accent-green)' : 'transparent',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          transition: 'all 0.1s ease',
                          cursor: 'pointer'
                        }}
                      >
                        {isDone ? '✓' : ''}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-lg" style={{ marginTop: '2rem' }}>
        <button className="btn btn-danger btn-sm" onClick={handleDeleteSpace}>Delete Space</button>
      </div>
    </div>
  );
}
