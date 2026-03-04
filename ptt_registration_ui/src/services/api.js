import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ptt_admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const getSeatInfo = () =>
  api.get('/registrations/seat-info').then((r) => r.data.data)

export const getRegistrations = (params) =>
  api.get('/registrations', { params }).then((r) => r.data.data)

export const createRegistration = (data) =>
  api.post('/registrations', data).then((r) => r.data)

export const adminLogin = (credentials) =>
  api.post('/admin/login', credentials).then((r) => r.data.data)

export const getAdminRegistrations = (params) =>
  api.get('/admin/registrations', { params }).then((r) => r.data.data)

export const getAdminSettings = () =>
  api.get('/admin/settings').then((r) => r.data.data)

export const updateMaxSeats = (max_seats) =>
  api.put('/admin/settings', { max_seats }).then((r) => r.data)

export const deleteAdminRegistration = (id) =>
  api.delete(`/admin/registrations/${id}`).then((r) => r.data)

export default api
