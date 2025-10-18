import api from '../lib/api'
import type { OrderItem, Page } from '../types'

export async function createOrder(payload: { buyerId: number; sellerId: number; productId: number; quantity: number; totalAmount: number; status: string; shippingDetails?: string }): Promise<OrderItem> {
  const { data } = await api.post<OrderItem>('/marketplace/orders', payload)
  return data
}

export async function getOrdersByBusiness(businessId: number, params: { page?: number; size?: number; status?: string } = {}): Promise<Page<OrderItem>> {
  const { data } = await api.get(`/marketplace/orders`, { params: { businessId, ...params } })
  return data
}

export async function updateOrderStatus(orderId: number, status: string): Promise<void> {
  await api.put(`/marketplace/orders/${orderId}/status`, null, { params: { status } })
}
