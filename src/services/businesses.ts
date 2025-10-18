import api from '../lib/api'
import type { Business, Page } from '../types'

export async function getBusiness(id: number): Promise<Business> {
  const { data } = await api.get<Business>(`/marketplace/businesses/${id}`)
  return data
}

export async function getBusinesses(params: { page?: number; size?: number; industry?: string; location?: string } = {}): Promise<Page<Business>> {
  const { data } = await api.get(`/marketplace/businesses`, { params })
  return data
}

export async function createBusiness(payload: Record<string, unknown>): Promise<Business> {
  const { data } = await api.post<Business>('/marketplace/businesses', payload)
  return data
}

export async function updateBusiness(id: number, payload: Record<string, unknown>): Promise<Business> {
  const { data } = await api.put<Business>(`/marketplace/businesses/${id}`, payload)
  return data
}

export async function verifyBusiness(id: number): Promise<void> {
  await api.post(`/marketplace/businesses/${id}/verify`)
}

export async function getBusinessesByOwner(ownerId: number, params: { page?: number; size?: number } = {}): Promise<Page<Business>> {
  const { data } = await api.get(`/marketplace/businesses/by-owner/${ownerId}`, { params })
  return data
}
