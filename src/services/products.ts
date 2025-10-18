import api from '../lib/api'
import type { Page, Product } from '../types'

export async function getProduct(id: number): Promise<Product> {
  const { data } = await api.get<Product>(`/marketplace/products/${id}`)
  return data
}

export async function getProductsByBusiness(businessId: number, params: any = {}): Promise<Page<Product>> {
  const { data } = await api.get(`/marketplace/businesses/${businessId}/products`, { params })
  return data
}

export async function createProduct(form: FormData): Promise<Product> {
  const { data } = await api.post<Product>(`/marketplace/products`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
  return data
}

export async function updateProduct(id: number, form: FormData): Promise<Product> {
  const { data } = await api.put<Product>(`/marketplace/products/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
  return data
}

export async function deleteProduct(id: number): Promise<void> {
  await api.delete(`/marketplace/products/${id}`)
}

export async function searchProductsByService(serviceId: number, params: { name?: string; page?: number; size?: number } = {}): Promise<Page<Product>> {
  const { data } = await api.get(`/marketplace/products/search-by-service`, { params: { serviceId, ...params } })
  return data
}
