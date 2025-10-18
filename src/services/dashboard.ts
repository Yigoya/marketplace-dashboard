import api from '../lib/api'
import type { ProductPerformance, InquiryAnalytics, ProfileViews } from '../types'

export async function getProductPerformance(businessId: number): Promise<ProductPerformance[]> {
  const { data } = await api.get<ProductPerformance[]>(`/marketplace/dashboard/${businessId}/product-performance`)
  return data
}

export async function getInquiryAnalytics(businessId: number): Promise<InquiryAnalytics> {
  const { data } = await api.get<InquiryAnalytics>(`/marketplace/dashboard/${businessId}/inquiry-analytics`)
  return data
}

export async function getProfileViews(businessId: number): Promise<ProfileViews> {
  const { data } = await api.get<ProfileViews>(`/marketplace/dashboard/${businessId}/profile-views`)
  return data
}

export async function bulkUploadProducts(businessId: number, payload: any): Promise<void> {
  await api.post(`/marketplace/dashboard/${businessId}/bulk-products`, payload)
}
