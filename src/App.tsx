import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { CommandPaletteProvider } from './contexts/CommandPaletteContext'
import { ErrorBoundary } from './components/ErrorBoundary'
import Login from './features/auth/Login'
import Register from './features/auth/Register'
import Dashboard from './features/dashboard/Dashboard'
import KanbanBoard from './features/kanban/KanbanBoard'
import Layout from './components/layout/Layout'
import CommandPalette from './components/command/CommandPalette'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="kanban" element={<KanbanBoard />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CommandPaletteProvider>
          <Router>
            <AppRoutes />
            <CommandPalette />
            <Toaster position="top-right" richColors />
          </Router>
        </CommandPaletteProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App

