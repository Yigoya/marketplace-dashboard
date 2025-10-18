import api from '../lib/api'

export interface AdminServiceNode {
  serviceId?: number
  name: string
  description?: string | null
  icon?: string | null
  categoryId?: number
  services?: AdminServiceNode[]
}

export interface AdminCategoryNode {
  categoryId: number
  categoryName: string
  description?: string | null
  icon?: string | null
  services: AdminServiceNode[]
}

export async function getAdminServices(): Promise<AdminCategoryNode[]> {
  const { data } = await api.get<AdminCategoryNode[]>('/admin/services')
  return data
}
