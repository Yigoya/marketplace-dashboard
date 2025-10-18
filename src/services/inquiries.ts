import api from '../lib/api'
import type { Inquiry, Page } from '../types'

export async function createInquiry(payload: { subject: string; message: string; senderId: number; recipientId: number; productId: number }): Promise<Inquiry> {
  const { data } = await api.post<Inquiry>('/marketplace/inquiries', payload)
  return data
}

export async function getInquiry(id: number): Promise<Inquiry> {
  const { data } = await api.get<Inquiry>(`/marketplace/inquiries/${id}`)
  return data
}

export async function getInquiriesByBusiness(businessId: number, params: { page?: number; size?: number } = {}): Promise<Page<Inquiry> | Inquiry[]> {
  const { data } = await api.get(`/marketplace/inquiries`, { params: { businessId, ...params } })
  return data
}

export async function respondToInquiry(inquiryId: number, payload: { responseMessage: string; status: string }): Promise<void> {
  await api.put(`/marketplace/inquiries/${inquiryId}/respond`, payload)
}
