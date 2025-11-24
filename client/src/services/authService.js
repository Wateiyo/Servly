import api from './api'

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  getMe: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },

  updateUser: async (userData) => {
    const response = await api.put('/auth/update', userData)
    return response.data
  },

  updatePassword: async (passwordData) => {
    const response = await api.put('/auth/updatepassword', passwordData)
    return response.data
  },

  logout: async () => {
    const response = await api.get('/auth/logout')
    return response.data
  },

  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgotpassword', { email })
    return response.data
  }
}

export default authService
