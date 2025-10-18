import api from '../lib/api'
import type { AuthLoginRequest, AuthRegisterRequest, AuthResponse } from '../types'

export async function login(payload: AuthLoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', payload)
  return data
}

export async function register(payload: AuthRegisterRequest): Promise<{ id?: number } & Record<string, unknown>> {
  const { data } = await api.post('/auth/register', payload)
  return data
}
