import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, FolderKanban, Columns2, GanttChart,
  FileText, Bot, BarChart3, Settings, LogOut, Orbit, ChevronLeft
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Avatar from './Avatar'

const links = [
  { to: '/app/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/projects',   icon: FolderKanban,    label: 'Projects' },
  { to: '/app/kanban',     icon: Columns2,         label: 'Kanban Board' },
  { to: '/app/gantt',      icon: GanttChart,       label: 'Gantt Chart' },
  { to: '/app/notes',      icon: FileText,         label: 'Meeting Notes' },
  { to: '/app/ai',         icon: Bot,              label: 'AI Assistant' },
  { to: '/app/reports',    icon: BarChart3,        label: 'Reports' },
]

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <aside className={`relative flex flex-col shrink-0 h-screen bg-orbit-surface border-r border-orbit-border transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-orbit-border">
        <div className="w-8 h-8 shrink-0 rounded-lg bg-orbit-accent/20 border border-orbit-accent/40 flex items-center justify-center">
          <Orbit size={16} className="text-orbit-accent" />
        </div>
        {!collapsed && <span className="font-bold text-orbit-text tracking-tight">Orbit</span>}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-orbit-card border border-orbit-border flex items-center justify-center hover:border-orbit-accent transition-colors z-10"
      >
        <ChevronLeft size={12} className={`text-orbit-subtext transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
      </button>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 flex flex-col gap-0.5">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title={collapsed ? label : undefined}
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User + actions */}
      <div className="border-t border-orbit-border p-2">
        <button className="sidebar-link w-full" title={collapsed ? 'Settings' : undefined}>
          <Settings size={18} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button onClick={handleLogout} className="sidebar-link w-full text-orbit-red hover:text-orbit-red hover:bg-orbit-red/10" title={collapsed ? 'Logout' : undefined}>
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
        {user && (
          <div className="flex items-center gap-2.5 px-3 py-2 mt-1">
            <Avatar initials={user.name.split(' ').map(n => n[0]).join('')} size="sm" />
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-orbit-text truncate">{user.name}</p>
                <p className="text-xs text-orbit-muted truncate">{user.role}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}
