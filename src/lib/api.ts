import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://hulumoya.zapto.org'

export const api = axios.create({
  baseURL: API_BASE_URL,
})

// Token management via localStorage to survive refresh
function getToken(): string | null {
  try {
    return localStorage.getItem('auth_token')
  } catch {
    return null
  }
}

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      try {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_user')
      } catch {}
    }
    return Promise.reject(err)
  }
)

export default api

// Build image URL from API base: `${base}/uploads/image/<name>`
// - Accepts absolute URLs (returned as-is)
// - Accepts relative names like "abc.jpg" or paths like "uploads/image/abc.jpg"
export function imageUrl(filename?: string | null): string | undefined {
  if (!filename) return undefined
  if (/^https?:\/\//i.test(filename)) return filename

  const base = ((import.meta.env.VITE_FILES_BASE_URL as string | undefined) || API_BASE_URL).replace(/\/$/, '')
  let path = filename.replace(/^\/+/, '')

  // If already prefixed with uploads/image/ keep it, otherwise normalize
  if (path.startsWith('uploads/image/')) {
    return `${base}/${path}`
  }
  if (path.startsWith('uploads/')) {
    // ensure it is uploads/image/<file>
    path = path.replace(/^uploads\/?/, 'uploads/')
  } else {
    path = `uploads/${path}`
  }
  return `${base}/${path}`
}
