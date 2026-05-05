import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Orbit, Mail, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function LoginPage() {
  const [show, setShow] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    login(form.email, form.password)
    navigate('/app/dashboard')
  }

  return (
    <div className="min-h-screen bg-orbit-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-orbit-surface border-r border-orbit-border flex-col items-center justify-center p-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="relative text-center">
          <div className="w-14 h-14 rounded-2xl bg-orbit-accent/20 border border-orbit-accent/40 flex items-center justify-center mx-auto mb-6">
            <Orbit size={28} className="text-orbit-accent" />
          </div>
          <h2 className="text-3xl font-bold mb-3">Welcome back</h2>
          <p className="text-orbit-subtext text-sm max-w-xs mx-auto leading-relaxed">Your team is already moving. Pick up right where you left off.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left max-w-sm mx-auto">
            {[['24+','Active tasks'],['6','Projects'],['98%','Uptime'],['4x','Faster delivery']].map(([v,l]) => (
              <div key={l} className="card py-3">
                <p className="text-orbit-accent font-bold text-xl">{v}</p>
                <p className="text-orbit-muted text-xs">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <Orbit size={20} className="text-orbit-accent" />
            <span className="font-bold text-orbit-text">Orbit</span>
          </div>
          <h1 className="text-2xl font-bold mb-1">Sign in to Orbit</h1>
          <p className="text-orbit-subtext text-sm mb-8">Don't have an account? <Link to="/signup" className="text-orbit-accent hover:underline">Sign up free</Link></p>

          {error && <div className="bg-orbit-red/10 border border-orbit-red/30 text-orbit-red text-sm px-4 py-3 rounded-lg mb-5">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-orbit-subtext mb-1.5">Email address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
                <input type="email" className="input pl-9" placeholder="you@company.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-orbit-subtext mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
                <input type={show ? 'text' : 'password'} className="input pl-9 pr-10" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-orbit-muted hover:text-orbit-subtext" onClick={() => setShow(!show)}>
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-xs text-orbit-accent hover:underline">Forgot password?</button>
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3 text-sm mt-1">Sign In</button>
          </form>

          <div className="relative flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-orbit-border" />
            <span className="text-orbit-muted text-xs">or continue with</span>
            <div className="flex-1 h-px bg-orbit-border" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {['Google','GitHub'].map(p => (
              <button key={p} className="btn-secondary justify-center py-2.5 text-sm">{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
