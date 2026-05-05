import { Link, useLocation } from 'react-router-dom'
import { Orbit, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function PublicNav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-orbit-border/60 bg-orbit-bg/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-orbit-accent/20 border border-orbit-accent/40 flex items-center justify-center">
            <Orbit size={18} className="text-orbit-accent" />
          </div>
          <span className="font-bold text-lg text-orbit-text tracking-tight">Orbit</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {[['/', 'Home'], ['/features', 'Features']].map(([to, label]) => (
            <Link key={to} to={to} className={`text-sm font-medium transition-colors ${pathname === to ? 'text-orbit-accent' : 'text-orbit-subtext hover:text-orbit-text'}`}>{label}</Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
          <Link to="/signup" className="btn-primary text-sm">Get Started</Link>
        </div>

        <button className="md:hidden text-orbit-subtext" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-orbit-border bg-orbit-surface px-6 py-4 flex flex-col gap-3">
          <Link to="/" className="text-sm text-orbit-subtext hover:text-orbit-text" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/features" className="text-sm text-orbit-subtext hover:text-orbit-text" onClick={() => setOpen(false)}>Features</Link>
          <Link to="/login" className="text-sm text-orbit-subtext hover:text-orbit-text" onClick={() => setOpen(false)}>Sign In</Link>
          <Link to="/signup" className="btn-primary text-sm w-fit" onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  )
}
