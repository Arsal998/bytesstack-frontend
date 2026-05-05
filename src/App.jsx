import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'

import LandingPage  from './pages/public/LandingPage'
import FeaturesPage from './pages/public/FeaturesPage'
import LoginPage    from './pages/public/LoginPage'
import SignupPage   from './pages/public/SignupPage'

import AppLayout    from './components/AppLayout'
import DashboardPage from './pages/app/DashboardPage'
import ProjectsPage  from './pages/app/ProjectsPage'
import KanbanPage    from './pages/app/KanbanPage'
import GanttPage     from './pages/app/GanttPage'
import NotesPage     from './pages/app/NotesPage'
import AIPage        from './pages/app/AIPage'
import ReportsPage   from './pages/app/ReportsPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/"         element={<LandingPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/signup"   element={<SignupPage />} />

          {/* App (protected via AppLayout) */}
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="projects"  element={<ProjectsPage />} />
            <Route path="kanban"    element={<KanbanPage />} />
            <Route path="gantt"     element={<GanttPage />} />
            <Route path="notes"     element={<NotesPage />} />
            <Route path="ai"        element={<AIPage />} />
            <Route path="reports"   element={<ReportsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
