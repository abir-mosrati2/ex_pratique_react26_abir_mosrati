import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001',
})

export const getProperties = async () => {
  const response = await api.get('/properties')
  return response.data
}

export const getPropertyById = async (id) => {
  const response = await api.get(`/properties/${id}`)
  return response.data
}

export const updateProperty = async (id, data) => {
  const response = await api.patch(`/properties/${id}`, data)
  return response.data
}

export default api
