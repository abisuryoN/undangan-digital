import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Public: View invitation
export const getInvitation = async (slug) => {
  const response = await api.get(`/invitation/${slug}`)
  return response.data
}

// Admin: CRUD endpoints
export const getInvitations = async () => {
  const response = await api.get('/invitations')
  return response.data
}

export const createInvitation = async (data) => {
  const response = await api.post('/invitations', data)
  return response.data
}

export const updateInvitation = async (slug, data) => {
  const response = await api.put(`/invitations/${slug}`, data)
  return response.data
}

export const deleteInvitation = async (slug) => {
  const response = await api.delete(`/invitations/${slug}`)
  return response.data
}

export default api
