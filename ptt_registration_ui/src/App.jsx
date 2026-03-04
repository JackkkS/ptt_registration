import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { RegistrationProvider } from './contexts/RegistrationContext'
import Header from './components/Header'
import Toast from './components/Toast'
import ProtectedRoute from './components/ProtectedRoute'
import UserPage from './pages/UserPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminDashboardPage from './pages/AdminDashboardPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RegistrationProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <Toast />
            <Routes>
              <Route path="/" element={<UserPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </RegistrationProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
