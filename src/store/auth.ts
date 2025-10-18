import { create } from 'zustand'
import type { User } from '../types'

interface AuthState {
  token: string | null
  user: User | null
  businessId: number | null
  setAuth: (token: string, user: User) => void
  clear: () => void
  setBusinessId: (id: number) => void
}

function load<T>(key: string): T | null {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : null
  } catch {
    return null
  }
}

export const useAuth = create<AuthState>((set) => ({
  token: (typeof window !== 'undefined' && localStorage.getItem('auth_token')) || null,
  user: (typeof window !== 'undefined' && load<User>('auth_user')) || null,
  businessId: (typeof window !== 'undefined' && load<number>('business_id')) || null,
  setAuth: (token, user) => {
    try {
      localStorage.setItem('auth_token', token)
      localStorage.setItem('auth_user', JSON.stringify(user))
    } catch {}
    set({ token, user })
  },
  clear: () => {
    try {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')
      localStorage.removeItem('business_id')
    } catch {}
    set({ token: null, user: null, businessId: null })
  },
  setBusinessId: (id) => {
    try { localStorage.setItem('business_id', JSON.stringify(id)) } catch {}
    set({ businessId: id })
  },
}))
