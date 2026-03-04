import { createContext, useContext, useState, useCallback } from 'react'
import {
  getSeatInfo,
  getRegistrations,
  createRegistration,
  getAdminSettings,
  getAdminRegistrations,
  updateMaxSeats as apiUpdateMaxSeats,
  deleteAdminRegistration,
} from '../services/api'

const RegistrationContext = createContext(null)

export function RegistrationProvider({ children }) {
  const [seatInfo, setSeatInfo] = useState(null)
  const [registrations, setRegistrations] = useState({ data: [], total: 0, page: 1, limit: 10 })
  const [publicLoading, setPublicLoading] = useState(false)
  const [publicError, setPublicError] = useState(null)

  const [adminSeatInfo, setAdminSeatInfo] = useState(null)
  const [adminRegistrations, setAdminRegistrations] = useState({ data: [], total: 0, page: 1, limit: 10 })
  const [adminLoading, setAdminLoading] = useState(false)
  const [adminError, setAdminError] = useState(null)

  const [toast, setToast] = useState(null)

  const showToast = useCallback((type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3500)
  }, [])

  const fetchSeatInfo = useCallback(async () => {
    try {
      const data = await getSeatInfo()
      setSeatInfo(data)
    } catch {
    }
  }, [])

  const fetchRegistrations = useCallback(async (params = {}) => {
    setPublicLoading(true)
    setPublicError(null)
    try {
      const data = await getRegistrations(params)
      setRegistrations(data)
    } catch (err) {
      setPublicError(err.response?.data?.message || 'ไม่สามารถดึงข้อมูลได้')
    } finally {
      setPublicLoading(false)
    }
  }, [])

  const register = useCallback(async (formData) => {
    try {
      const result = await createRegistration(formData)
      await fetchSeatInfo()
      return { success: true, data: result }
    } catch (err) {
      const msg = err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่'
      return { success: false, message: msg }
    }
  }, [fetchSeatInfo])

  const fetchAdminSettings = useCallback(async () => {
    setAdminLoading(true)
    setAdminError(null)
    try {
      const data = await getAdminSettings()
      setAdminSeatInfo(data)
    } catch (err) {
      setAdminError(err.response?.data?.message || 'ไม่สามารถดึงข้อมูลการตั้งค่าได้')
    } finally {
      setAdminLoading(false)
    }
  }, [])

  const fetchAdminRegistrations = useCallback(async (params = {}) => {
    setAdminLoading(true)
    setAdminError(null)
    try {
      const data = await getAdminRegistrations(params)
      setAdminRegistrations(data)
    } catch (err) {
      setAdminError(err.response?.data?.message || 'ไม่สามารถดึงข้อมูลได้')
    } finally {
      setAdminLoading(false)
    }
  }, [])

  const updateMaxSeats = useCallback(async (max_seats) => {
    try {
      await apiUpdateMaxSeats(max_seats)
      await fetchAdminSettings()
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่'
      return { success: false, message: msg }
    }
  }, [fetchAdminSettings])

  const deleteRegistration = useCallback(async (id) => {
    try {
      await deleteAdminRegistration(id)
      await fetchAdminSettings()
      return { success: true }
    } catch (err) {
      const msg = err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่'
      return { success: false, message: msg }
    }
  }, [fetchAdminSettings])

  return (
    <RegistrationContext.Provider
      value={{
        seatInfo,
        registrations,
        publicLoading,
        publicError,
        fetchSeatInfo,
        fetchRegistrations,
        register,
        adminSeatInfo,
        adminRegistrations,
        adminLoading,
        adminError,
        fetchAdminSettings,
        fetchAdminRegistrations,
        updateMaxSeats,
        deleteRegistration,
        toast,
        showToast,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  )
}

export function useRegistration() {
  return useContext(RegistrationContext)
}
