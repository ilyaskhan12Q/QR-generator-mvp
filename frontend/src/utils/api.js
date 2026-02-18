import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 seconds
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred'
    return Promise.reject(new Error(errorMessage))
  }
)

export const qrAPI = {
  /**
   * Generate QR code
   * @param {Object} payload - { type, data, options }
   * @returns {Promise} QR code data
   */
  generateQR: async (payload) => {
    return await api.post('/qr/generate', payload)
  },

  /**
   * Health check
   * @returns {Promise} Server health status
   */
  healthCheck: async () => {
    return await api.get('/health')
  }
}

export default api
