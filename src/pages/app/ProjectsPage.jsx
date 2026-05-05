import { useState } from 'react'
import { Plus, Search, Filter, Users, CheckSquare, Calendar, MoreHorizontal } from 'lucide-react'
import { projects } from '../../data/mockData'
import ProgressBar from '../../components/ProgressBar'

const statusColors = {
  'In Progress': 'badge-purple',
  'Completed':   'badge-green',
  'Planning':    'badge-cyan',
  'On Hold':     'badge-orange',
}
const priorityColors = {
  'High':   'badge-red',
  'Medium': 'badge-orange',
  'Low':    'badge-gray',
}

export default function ProjectsPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('grid')

  const statuses = ['All', 'In Progress', 'Planning', 'Completed', 'On Hold']
  const filtered = projects.filter(p =>
    (filter === 'All' || p.status === filter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title">Projects</h1>
          <p className="section-sub">{projects.length} total projects</p>
        </div>
        <button className="btn-primary shrink-0"><Plus size={16} />New Project</button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
          <input className="input pl-9 text-sm" placeholder="Search projects…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${filter === s ? 'border-orbit-accent bg-orbit-accent/10 text-orbit-accent' : 'border-orbit-border text-orbit-subtext hover:border-orbit-accent/50'}`}>{s}</button>
          ))}
        </div>
        <div className="flex gap-1 border border-orbit-border rounded-lg p-0.5 h-9">
          {['grid','list'].map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-3 rounded-md text-xs font-medium transition-all ${view === v ? 'bg-orbit-accent/15 text-orbit-accent' : 'text-orbit-muted hover:text-orbit-subtext'}`}>{v.charAt(0).toUpperCase()+v.slice(1)}</button>
          ))}
        </div>
      </div>

      {/* Project cards */}
      {view === 'grid' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(p => (
            <div key={p.id} className="card-hover flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: p.color + '20', border: `1.5px solid ${p.color}40`, color: p.color }}>
                    {p.name[0]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-orbit-text text-sm">{p.name}</h3>
                    <p className="text-xs text-orbit-muted mt-0.5 line-clamp-1">{p.description}</p>
                  </div>
                </div>
                <button className="text-orbit-muted hover:text-orbit-text"><MoreHorizontal size={16} /></button>
              </div>

              <div className="flex gap-2 flex-wrap">
                <span className={statusColors[p.status]}>{p.status}</span>
                <span className={priorityColors[p.priority]}>{p.priority}</span>
                {p.tags.map(t => <span key={t} className="badge-gray">{t}</span>)}
              </div>

              <ProgressBar value={p.progress} color={p.color} height={6} showLabel />

              <div className="flex items-center justify-between text-xs text-orbit-muted pt-1 border-t border-orbit-border">
                <span className="flex items-center gap-1"><Users size={12} />{p.members} members</span>
                <span className="flex items-center gap-1"><CheckSquare size={12} />{p.tasks} tasks</span>
                <span className="flex items-center gap-1"><Calendar size={12} />{p.dueDate}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-orbit-border">
                {['Project','Status','Priority','Progress','Members','Due Date'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-orbit-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-orbit-border/50 hover:bg-orbit-surface/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
                      <span className="font-medium text-orbit-text">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={statusColors[p.status]}>{p.status}</span></td>
                  <td className="px-4 py-3"><span className={priorityColors[p.priority]}>{p.priority}</span></td>
                  <td className="px-4 py-3 min-w-[120px]">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={p.progress} color={p.color} height={5} />
                      <span className="text-xs text-orbit-muted shrink-0">{p.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-orbit-subtext">{p.members}</td>
                  <td className="px-4 py-3 text-orbit-subtext">{p.dueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
