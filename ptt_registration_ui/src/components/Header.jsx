import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <header className="bg-ptt-green shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 40 40" className="w-6 h-6">
                <circle cx="20" cy="20" r="18" fill="#006B3C" />
                <text x="20" y="26" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="sans-serif">PTT</text>
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-base leading-tight group-hover:text-yellow-200 transition-colors">
                PTT Registration
              </p>
              <p className="text-green-200 text-xs leading-tight">ระบบลงทะเบียนเข้างาน</p>
            </div>
          </Link>

          <nav className="flex items-center gap-2">
            {isAdminPage && isAuthenticated ? (
              <>
                <span className="hidden sm:flex items-center gap-1.5 text-green-100 text-sm mr-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  Admin
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  ออกจากระบบ
                </button>
              </>
            ) : !isAdminPage ? (
              <Link
                to="/admin/login"
                className="text-green-100 hover:text-white text-sm transition-colors"
              >
                Admin
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  )
}
