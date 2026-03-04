import { createContext, useContext, useState, useCallback } from 'react'
import { adminLogin } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('ptt_admin_token'))
  const [authError, setAuthError] = useState(null)
  const [authLoading, setAuthLoading] = useState(false)

  const isAuthenticated = Boolean(token)

  const login = useCallback(async (username, password) => {
    setAuthLoading(true)
    setAuthError(null)
    try {
      const data = await adminLogin({ username, password })
      localStorage.setItem('ptt_admin_token', data.token)
      setToken(data.token)
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่'
      setAuthError(msg)
      return { success: false, message: msg }
    } finally {
      setAuthLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('ptt_admin_token')
    setToken(null)
    setAuthError(null)
  }, [])

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, authError, authLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
