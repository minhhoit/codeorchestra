import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
})

// Request interceptor for adding auth token
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Response interceptor for handling errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
      }
    }
    return Promise.reject(error)
  }
)

// User API
export const userApi = {
  register: (data: { email: string; username: string; password: string; firstName?: string; lastName?: string }) =>
    apiClient.post('/api/users/register', data),

  login: (data: { email: string; password: string }) =>
    apiClient.post('/api/users/login', data),

  getAll: () => apiClient.get('/api/users'),

  getById: (id: number) => apiClient.get(`/api/users/${id}`),

  update: (id: number, data: { email?: string; username?: string; firstName?: string; lastName?: string }) =>
    apiClient.put(`/api/users/${id}`, data),

  delete: (id: number) => apiClient.delete(`/api/users/${id}`),
}

// Workflow API
export const workflowApi = {
  start: (data: { workflowId?: string; input: string }) =>
    apiClient.post('/api/workflows/start', data),

  getStatus: (workflowId: string) =>
    apiClient.get(`/api/workflows/${workflowId}`),

  list: (params?: { limit?: number; skip?: number }) =>
    apiClient.get('/api/workflows', { params }),
}

// AI API
export const aiApi = {
  chat: (data: { prompt: string; max_tokens?: number; temperature?: number }) =>
    apiClient.post('/api/ai/api/chat', data),

  analyze: (data: { text: string; analysis_type: string }) =>
    apiClient.post('/api/ai/api/analyze', data),

  codeReview: (data: { code: string; language: string }) =>
    apiClient.post('/api/ai/api/code-review', data),
}

export default apiClient
