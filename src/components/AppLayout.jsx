import { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { Bell, Search } from 'lucide-react'
import Sidebar from './Sidebar'
import { useAuth } from '../context/AuthContext'
import Avatar from './Avatar'

export default function AppLayout() {
  const { user } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  if (!user) return <Navigate to="/login" replace />

  const initials = user.name.split(' ').map(n => n[0]).join('')

  return (
    <div className="flex h-screen overflow-hidden bg-orbit-bg">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top bar */}
        <header className="h-16 shrink-0 border-b border-orbit-border bg-orbit-surface/80 backdrop-blur flex items-center px-6 gap-4">
          <div className="flex-1 max-w-md relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
            <input className="input pl-9 py-2 text-xs h-9" placeholder="Search tasks, projects, notes…" />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button className="relative btn-ghost p-2">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orbit-accent" />
            </button>
            <Avatar initials={initials} size="sm" online={user.status || 'Online'} />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
