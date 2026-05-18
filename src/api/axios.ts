import axios from 'axios'
import { getToken } from '@/utils/storage'

const timeout = Number(import.meta.env.VITE_DEFAULT_TIMEOUT) || 10000

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  if (import.meta.env.VITE_ENABLE_LOGS === 'true') {
    console.debug('[API]', config.method?.toUpperCase(), config.url)
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error.response?.data?.message ?? error.message ?? 'Request failed'
    return Promise.reject(new Error(message))
  },
)
