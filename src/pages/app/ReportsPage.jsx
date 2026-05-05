import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { reportsData, teamMembers } from '../../data/mockData'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import ProgressBar from '../../components/ProgressBar'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-orbit-card border border-orbit-border rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-orbit-muted mb-1 font-medium">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color || p.fill }}>
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

const kpis = [
  { label: 'Sprint Velocity',   value: '61 pts', change: '+14%', trend: 'up' },
  { label: 'Task Completion',   value: '87%',    change: '+5%',  trend: 'up' },
  { label: 'Avg. Cycle Time',   value: '3.2 days', change: '-0.4', trend: 'up' },
  { label: 'Open Bugs',         value: '4',      change: '+2',   trend: 'down' },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title">Reports & Analytics</h1>
        <p className="section-sub">Sprint 4 · BytesStack Platform</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(({ label, value, change, trend }) => (
          <div key={label} className="card flex flex-col gap-2">
            <p className="text-xs text-orbit-muted font-medium">{label}</p>
            <p className="text-2xl font-bold text-orbit-text">{value}</p>
            <div className={`flex items-center gap-1 text-xs font-semibold ${trend === 'up' ? 'text-orbit-green' : 'text-orbit-red'}`}>
              {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {change} vs last sprint
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Burndown */}
        <div className="card">
          <h2 className="font-semibold text-orbit-text text-sm mb-1">Sprint Burndown</h2>
          <p className="text-xs text-orbit-muted mb-4">Remaining story points over sprint</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={reportsData.burndown}>
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="ideal" stroke="#6b7280" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="Ideal" />
              <Line type="monotone" dataKey="actual" stroke="#6c63ff" strokeWidth={2.5} dot={{ r: 3, fill: '#6c63ff' }} name="Actual" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Velocity */}
        <div className="card">
          <h2 className="font-semibold text-orbit-text text-sm mb-1">Team Velocity</h2>
          <p className="text-xs text-orbit-muted mb-4">Story points completed per sprint</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={reportsData.velocity} barSize={28}>
              <XAxis dataKey="sprint" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="points" fill="#6c63ff" radius={[4,4,0,0]} name="Points" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Task distribution donut */}
        <div className="card">
          <h2 className="font-semibold text-orbit-text text-sm mb-1">Task Distribution</h2>
          <p className="text-xs text-orbit-muted mb-4">Current sprint breakdown</p>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={reportsData.taskStatus} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {reportsData.taskStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5 flex-1">
              {reportsData.taskStatus.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
                    <span className="text-orbit-subtext">{name}</span>
                  </div>
                  <span className="font-semibold text-orbit-text">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Member contributions */}
        <div className="card">
          <h2 className="font-semibold text-orbit-text text-sm mb-1">Member Contributions</h2>
          <p className="text-xs text-orbit-muted mb-4">Tasks completed this sprint</p>
          <div className="space-y-4">
            {reportsData.memberContrib.map((m, i) => {
              const member = teamMembers.find(t => t.initials === m.name)
              const maxPoints = Math.max(...reportsData.memberContrib.map(x => x.points))
              return (
                <div key={m.name} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: (member?.color || '#6c63ff') + '25', color: member?.color || '#6c63ff', border: `1.5px solid ${(member?.color || '#6c63ff')}40` }}>
                    {m.name}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-orbit-subtext">{member?.name || m.name}</span>
                      <span className="text-orbit-muted">{m.tasks} tasks · {m.points} pts</span>
                    </div>
                    <ProgressBar value={Math.round(m.points / maxPoints * 100)} color={member?.color || '#6c63ff'} height={5} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
