import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Shield, Users, BarChart3, Bot, Columns2, CheckCircle2, Star } from 'lucide-react'
import PublicNav from '../../components/PublicNav'

const features = [
  { icon: Columns2,  title: 'Kanban Boards',      desc: 'Drag-and-drop task management with real-time collaboration.' },
  { icon: BarChart3, title: 'Analytics',           desc: 'Burndown charts, velocity tracking, and team performance insights.' },
  { icon: Bot,       title: 'AI Assistant',        desc: 'Smart suggestions, auto-summaries, and intelligent task allocation.' },
  { icon: Users,     title: 'Team Collaboration',  desc: 'Roles, mentions, activity feeds, and shared workspaces.' },
  { icon: Shield,    title: 'Enterprise Security', desc: 'SSO, audit logs, and role-based access control.' },
  { icon: Zap,       title: 'Lightning Fast',      desc: 'Optimized for performance — zero lag even at scale.' },
]

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO @ NovaTech', text: 'Orbit transformed how our team ships. We reduced missed deadlines by 60% in the first month.' },
  { name: 'Marcus Reid', role: 'PM @ Horizon Labs', text: 'The AI assistant alone is worth it. It surfaces blockers before they become problems.' },
  { name: 'Amira Hasan', role: 'Lead Dev @ Pulse', text: 'Finally a project tool that doesn\'t get in your way. Clean, fast, and actually useful.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-orbit-bg text-orbit-text">
      <PublicNav />

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-orbit-accent/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-orbit-accent/8 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orbit-accent/30 bg-orbit-accent/10 text-orbit-accent2 text-xs font-semibold mb-8">
            <Zap size={12} className="text-orbit-accent" />
            AI-Powered Project Management
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Ship faster with<br />
            <span className="glow-text">intelligent orbit</span>
          </h1>
          <p className="text-orbit-subtext text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Orbit unifies your team's tasks, timelines, and AI insights into one elegant workspace. Stop juggling tools. Start shipping.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup" className="btn-primary text-base px-7 py-3">
              Start for free <ArrowRight size={16} />
            </Link>
            <Link to="/features" className="btn-secondary text-base px-7 py-3">Explore features</Link>
          </div>
          <p className="text-orbit-muted text-sm mt-5">No credit card required · 14-day trial · Cancel anytime</p>
        </div>

        {/* Dashboard mockup */}
        <div className="relative max-w-5xl mx-auto mt-20">
          <div className="card border-orbit-accent/20 shadow-2xl shadow-orbit-accent/10 overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-orbit-red/70" />
              <span className="w-3 h-3 rounded-full bg-orbit-orange/70" />
              <span className="w-3 h-3 rounded-full bg-orbit-green/70" />
              <span className="flex-1 mx-4 h-5 rounded bg-orbit-border text-xs text-orbit-muted flex items-center px-3">orbit.app/dashboard</span>
            </div>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[['24', 'Active Tasks','#6c63ff'],['6','Projects','#22d3ee'],['4','Team Members','#a78bfa'],['87%','Completion','#4ade80']].map(([v,l,c]) => (
                <div key={l} className="bg-orbit-surface border border-orbit-border rounded-lg p-3">
                  <p className="text-xl font-bold" style={{ color: c }}>{v}</p>
                  <p className="text-xs text-orbit-muted mt-0.5">{l}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['In Progress (3)','Review (2)','Done (5)'].map(col => (
                <div key={col} className="bg-orbit-surface border border-orbit-border rounded-lg p-3">
                  <p className="text-xs font-semibold text-orbit-subtext mb-2">{col}</p>
                  {[1,2].map(i => (
                    <div key={i} className="bg-orbit-card rounded p-2 mb-1.5 text-xs text-orbit-subtext border border-orbit-border">Task item #{i}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -inset-4 bg-orbit-accent/5 rounded-2xl blur-2xl -z-10" />
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything your team needs</h2>
            <p className="text-orbit-subtext text-lg max-w-xl mx-auto">One platform. All the tools. Zero friction.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-hover group">
                <div className="w-10 h-10 rounded-lg bg-orbit-accent/15 border border-orbit-accent/25 flex items-center justify-center mb-4 group-hover:bg-orbit-accent/25 transition-colors">
                  <Icon size={20} className="text-orbit-accent" />
                </div>
                <h3 className="font-semibold text-orbit-text mb-2">{title}</h3>
                <p className="text-orbit-subtext text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-t border-orbit-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Loved by builders</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text }) => (
              <div key={name} className="card">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_,i) => <Star key={i} size={14} className="text-orbit-orange fill-orbit-orange" />)}
                </div>
                <p className="text-orbit-subtext text-sm leading-relaxed mb-5">"{text}"</p>
                <div>
                  <p className="text-sm font-semibold text-orbit-text">{name}</p>
                  <p className="text-xs text-orbit-muted">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-orbit-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to launch your team into orbit?</h2>
          <p className="text-orbit-subtext mb-8">Join thousands of teams already using Orbit to ship better, faster.</p>
          <Link to="/signup" className="btn-primary text-base px-8 py-3">
            Get started free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orbit-border py-8 px-6 text-center text-orbit-muted text-sm">
        <p>© 2025 Orbit by BytesStack. Built for teams that ship.</p>
      </footer>
    </div>
  )
}
