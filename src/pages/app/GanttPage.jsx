import { useState } from 'react'
import { ganttTasks } from '../../data/mockData'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const statusColors = {
  'Done':        'badge-green',
  'In Progress': 'badge-purple',
  'To Do':       'badge-gray',
}

const TOTAL_DAYS = 90
const DAY_W = 12 // px per day

export default function GanttPage() {
  const [offset, setOffset] = useState(0)
  const visibleDays = 60
  const dayLabels = Array.from({ length: visibleDays }, (_, i) => {
    const d = new Date(2025, 5, 1)
    d.setDate(d.getDate() + i + offset)
    return d.getDate() === 1 ? d.toLocaleString('default', { month: 'short' }) : i + offset + 1 === 1 ? 'Jun' : (i % 7 === 0 ? (i + offset + 1) : '')
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Gantt Chart</h1>
          <p className="section-sub">Project timeline — BytesStack Platform</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost p-2" onClick={() => setOffset(Math.max(0, offset - 7))}><ChevronLeft size={16} /></button>
          <span className="text-xs text-orbit-subtext px-3">Jun – Aug 2025</span>
          <button className="btn-ghost p-2" onClick={() => setOffset(Math.min(TOTAL_DAYS - visibleDays, offset + 7))}><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="card overflow-auto">
        <div className="flex min-w-max">
          {/* Task labels */}
          <div className="w-52 shrink-0">
            <div className="h-10 border-b border-orbit-border flex items-center px-3">
              <span className="text-xs font-semibold text-orbit-muted">Task</span>
            </div>
            {ganttTasks.map(task => (
              <div key={task.id} className="h-12 border-b border-orbit-border/50 flex items-center gap-2 px-3">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: task.color }} />
                <span className="text-xs font-medium text-orbit-text truncate">{task.name}</span>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="flex-1 overflow-hidden">
            {/* Day header */}
            <div className="h-10 border-b border-orbit-border flex">
              {dayLabels.map((label, i) => (
                <div key={i} className="shrink-0 flex items-end justify-center pb-1.5 border-r border-orbit-border/30 text-orbit-muted" style={{ width: DAY_W }}>
                  {label && <span className="text-[9px]">{label}</span>}
                </div>
              ))}
            </div>

            {/* Task rows */}
            {ganttTasks.map(task => {
              const startX = Math.max(0, task.start - offset) * DAY_W
              const visStart = Math.max(0, task.start - offset)
              const visEnd = Math.min(visibleDays, task.start - offset + task.duration)
              const barW = Math.max(0, visEnd - visStart) * DAY_W

              return (
                <div key={task.id} className="relative h-12 border-b border-orbit-border/50 flex items-center" style={{ width: visibleDays * DAY_W }}>
                  {/* Subtle row grid */}
                  {Array.from({ length: visibleDays }).map((_, i) => (
                    <div key={i} className="absolute top-0 bottom-0 border-r border-orbit-border/20" style={{ left: i * DAY_W }} />
                  ))}
                  {/* Bar */}
                  {barW > 0 && (
                    <div
                      className="absolute h-6 rounded-md flex items-center px-2 text-xs font-medium text-white/90 overflow-hidden"
                      style={{ left: startX, width: barW, background: `linear-gradient(90deg, ${task.color}cc, ${task.color})`, boxShadow: `0 2px 8px ${task.color}40` }}
                      title={`${task.name} — ${task.duration} days`}
                    >
                      {barW > 60 && task.assignee}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Status column */}
          <div className="w-28 shrink-0 border-l border-orbit-border">
            <div className="h-10 border-b border-orbit-border flex items-center px-3">
              <span className="text-xs font-semibold text-orbit-muted">Status</span>
            </div>
            {ganttTasks.map(task => (
              <div key={task.id} className="h-12 border-b border-orbit-border/50 flex items-center px-3">
                <span className={statusColors[task.status]}>{task.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs text-orbit-subtext">
        {ganttTasks.map(t => (
          <div key={t.id} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm" style={{ background: t.color }} />
            {t.name}
          </div>
        ))}
      </div>
    </div>
  )
}
