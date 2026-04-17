import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useHabitStore } from '../hooks/useHabitStore';
import { dailyCompletionSeries, taskCompletionPercents } from '../utils/habitStore';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const { id } = useParams();
  const { getSpace } = useHabitStore();
  const space = getSpace(id);

  // Memoize analytics calculations
  const dailyData = useMemo(() => {
    if (!space) return [];
    return dailyCompletionSeries(space).map(d => ({
      ...d,
      displayDate: new Date(d.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    }));
  }, [space]);

  const taskStats = useMemo(() => {
    if (!space) return [];
    return taskCompletionPercents(space);
  }, [space]);

  if (!space) return <div className="container">Space not found.</div>;

  return (
    <div className="container fade-up flex-col gap-lg">
      <div className="flex items-center gap-sm">
        <Link to={`/space/${space.id}`} className="btn btn-ghost btn-sm">
          ← Back to Grid
        </Link>
      </div>

      <div>
        <h1 className="section-title">Dashboard: {space.name}</h1>
        <p className="section-sub">Visualize your consistency and habit adherence.</p>
      </div>

      {/* Progress Chart */}
      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Daily Completion % Trend</h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer>
            <LineChart data={dailyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="displayDate" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--accent-primary)' }}
              />
              <Line 
                type="monotone" 
                dataKey="percent" 
                name="Completion %"
                stroke="var(--accent-primary)" 
                strokeWidth={3}
                dot={{ r: 4, fill: 'var(--accent-primary)', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#fff', stroke: 'var(--accent-primary)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Per-Task Breakdown */}
      <div className="card flex-col gap-md">
        <h3 style={{ fontWeight: 600 }}>Habit Breakdown</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Completion percentage from start date to today.</p>
        
        <div className="flex-col gap-md" style={{ marginTop: '0.5rem' }}>
          {taskStats.map(task => (
            <div key={task.id}>
              <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem', fontSize: '0.9rem' }}>
                <span style={{ fontWeight: 500 }}>{task.name}</span>
                <span style={{ fontWeight: 600, color: 'var(--accent-green)' }}>{task.percent}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${task.percent}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
