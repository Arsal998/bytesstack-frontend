import { Link } from 'react-router-dom'
import { Columns2, GanttChart, Bot, BarChart3, Users, FileText, Zap, Shield, ArrowRight, CheckCircle2 } from 'lucide-react'
import PublicNav from '../../components/PublicNav'

const features = [
  {
    icon: Columns2, title: 'Kanban Boards', color: '#6c63ff',
    desc: 'Visualise your workflow with customisable Kanban boards. Drag and drop tasks between stages, set priorities, assign team members, and track progress in real time.',
    points: ['Unlimited columns & swimlanes', 'Custom card templates', 'WIP limits', 'Drag-and-drop across boards'],
  },
  {
    icon: GanttChart, title: 'Gantt Charts', color: '#22d3ee',
    desc: 'Plan timelines with interactive Gantt charts. Spot bottlenecks, adjust schedules with a drag, and keep every stakeholder aligned.',
    points: ['Milestone tracking', 'Dependency mapping', 'Critical path highlighting', 'Export to PDF / PNG'],
  },
  {
    icon: Bot, title: 'AI Assistant', color: '#a78bfa',
    desc: 'Let AI handle the grunt work. Auto-generate meeting summaries, surface blocked tasks, suggest sprint allocation, and answer questions about your project.',
    points: ['Smart sprint planning', 'Auto task summarisation', 'Risk detection', 'Natural language queries'],
  },
  {
    icon: BarChart3, title: 'Analytics & Reports', color: '#4ade80',
    desc: 'Deep-dive into team performance with burndown charts, velocity graphs, contribution heatmaps, and custom dashboards.',
    points: ['Burndown & burnup charts', 'Velocity tracking', 'Member contribution metrics', 'Scheduled email reports'],
  },
  {
    icon: FileText, title: 'Meeting Notes', color: '#fb923c',
    desc: 'Capture, organise, and share meeting notes inside the same workspace. Link action items directly to tasks and never lose context again.',
    points: ['Rich-text editor', 'Action item linking', 'Attendee tracking', 'Version history'],
  },
  {
    icon: Users, title: 'Team Management', color: '#f87171',
    desc: 'Invite collaborators, define roles, and manage permissions. Track workload balance and ensure no one is over-extended.',
    points: ['Role-based permissions', 'Workload heatmap', 'Guest access', 'Activity audit log'],
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-orbit-bg text-orbit-text">
      <PublicNav />

      <section className="pt-32 pb-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orbit-accent/30 bg-orbit-accent/10 text-orbit-accent2 text-xs font-semibold mb-6">
            <Zap size={12} /> Platform Features
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-5">
            Every tool your team<br /><span className="glow-text">will ever need</span>
          </h1>
          <p className="text-orbit-subtext text-lg leading-relaxed">From planning to shipping — Orbit covers the full lifecycle of software delivery.</p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid gap-8">
          {features.map(({ icon: Icon, title, desc, points, color }, i) => (
            <div key={title} className={`card flex flex-col md:flex-row gap-8 items-start ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center border" style={{ background: color + '18', borderColor: color + '40' }}>
                <Icon size={26} style={{ color }} />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-3 text-orbit-text">{title}</h2>
                <p className="text-orbit-subtext leading-relaxed mb-5 text-sm">{desc}</p>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-6">
                  {points.map(p => (
                    <li key={p} className="flex items-center gap-2 text-sm text-orbit-subtext">
                      <CheckCircle2 size={14} style={{ color }} className="shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security */}
      <section className="py-16 px-6 border-t border-orbit-border">
        <div className="max-w-4xl mx-auto text-center">
          <Shield size={36} className="text-orbit-accent mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Enterprise-grade security</h2>
          <p className="text-orbit-subtext mb-8">SOC 2 Type II · GDPR-compliant · AES-256 encryption at rest · TLS 1.3 in transit</p>
          <Link to="/signup" className="btn-primary px-8 py-3 text-base">Start free trial <ArrowRight size={16} /></Link>
        </div>
      </section>

      <footer className="border-t border-orbit-border py-8 px-6 text-center text-orbit-muted text-sm">
        <p>© 2025 Orbit by BytesStack.</p>
      </footer>
    </div>
  )
}
