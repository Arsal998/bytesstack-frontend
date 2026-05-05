import { CheckSquare, FolderKanban, Users, TrendingUp, ArrowUpRight, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { activityFeed, projects, teamMembers, reportsData } from '../../data/mockData'
import ProgressBar from '../../components/ProgressBar'
import Avatar from '../../components/Avatar'

const stats = [
  { label: 'Active Tasks',    value: '24',  change: '+3 this week', icon: CheckSquare, color: '#6c63ff' },
  { label: 'Projects',        value: '6',   change: '2 in progress', icon: FolderKanban, color: '#22d3ee' },
  { label: 'Team Members',    value: '4',   change: 'All active',   icon: Users,       color: '#a78bfa' },
  { label: 'Sprint Progress', value: '68%', change: '↑ 12% vs last', icon: TrendingUp,  color: '#4ade80' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-orbit-card border border-orbit-border rounded-lg px-3 py-2 text-xs">
      <p className="text-orbit-muted mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</p>)}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title">Dashboard</h1>
        <p className="section-sub">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="card flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-orbit-subtext">{label}</p>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: color + '20', border: `1px solid ${color}30` }}>
                <Icon size={15} style={{ color }} />
              </div>
            </div>
            <p className="text-2xl font-bold text-orbit-text">{value}</p>
            <p className="text-xs text-orbit-muted">{change}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Burndown chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-semibold text-orbit-text text-sm">Sprint Burndown</h2>
              <p className="text-xs text-orbit-muted mt-0.5">Sprint 4 · 7-day view</p>
            </div>
            <span className="badge-purple">Sprint 4</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={reportsData.burndown}>
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="ideal" stroke="#6b7280" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="Ideal" />
              <Line type="monotone" dataKey="actual" stroke="#6c63ff" strokeWidth={2.5} dot={false} name="Actual" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="card">
          <h2 className="font-semibold text-orbit-text text-sm mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {activityFeed.map(({ id, user, action, target, time, color }) => (
              <div key={id} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5" style={{ background: color + '25', color }}>
                  {user}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-orbit-subtext leading-relaxed">
                    <span className="font-medium text-orbit-text">{user}</span> {action}{' '}
                    <span className="text-orbit-accent">{target}</span>
                  </p>
                  <div className="flex items-center gap-1 mt-0.5 text-orbit-muted text-xs">
                    <Clock size={10} />{time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Active projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-orbit-text text-sm">Active Projects</h2>
            <button className="btn-ghost py-1 px-2 text-xs flex items-center gap-1">View all <ArrowUpRight size={12} /></button>
          </div>
          <div className="space-y-3">
            {projects.filter(p => p.status === 'In Progress').map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="w-2 h-8 rounded-full shrink-0" style={{ background: p.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-medium text-orbit-text truncate">{p.name}</p>
                    <span className="text-xs text-orbit-muted shrink-0 ml-2">{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} color={p.color} height={5} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-orbit-text text-sm">Team</h2>
            <span className="badge-green">4 active</span>
          </div>
          <div className="space-y-3">
            {teamMembers.map(m => (
              <div key={m.id} className="flex items-center gap-3">
                <Avatar initials={m.initials} color={m.color} online={m.status} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-orbit-text">{m.name}</p>
                  <p className="text-xs text-orbit-muted">{m.role}</p>
                </div>
                <span className="text-xs text-orbit-subtext shrink-0">{m.tasks} tasks</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
