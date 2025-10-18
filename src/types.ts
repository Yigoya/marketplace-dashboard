export type Role = 'ADMIN' | 'CUSTOMER' | 'BUSINESS_OWNER' | string

export interface User {
  id: number
  name: string
  email: string
  phoneNumber?: string
  role: Role
  status?: string
  profileImage?: string | null
  language?: string
}

export interface AuthLoginRequest {
  email: string
  password: string
  FCMToken?: string
  deviceType?: string
  deviceModel?: string
  operatingSystem?: string
}
export interface AuthRegisterRequest {
  name: string
  email: string
  phoneNumber: string
  password: string
}
export interface AuthResponse {
  token: string
  user: User
}

export interface Location {
  id?: number
  street?: string
  city?: string
  state?: string
  postalCode?: string
  country?: string
  name?: string
}

export interface Business {
  id: number
  name: string
  email?: string
  phoneNumber?: string
  businessType?: string
  description?: string
  website?: string
  isVerified?: boolean
  isFeatured?: boolean
  images?: string[]
  location?: Location | null
  industry?: string
  foundedYear?: number
  employeeCount?: number
  taxId?: string
  certifications?: string
  minOrderQuantity?: number
  tradeTerms?: string
  verified?: boolean
  featured?: boolean
}

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  currency: string
  stockQuantity: number
  minOrderQuantity: number
  images: string[]
  category?: string
  sku?: string
  businessId: number
  specifications?: string
  serviceIds?: number[]
  active: boolean
}

export interface Inquiry {
  id: number
  subject: string
  message: string
  senderId: number
  recipientId: number
  productId: number
  status: string
  respondedAt?: string | null
}

export interface OrderItem {
  id: number
  buyerId: number
  sellerId: number
  productId: number
  quantity: number
  totalAmount: number
  status: string
  shippingDetails?: string
  orderDate: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
}

export interface ProductPerformance {
  productId: number
  productName: string
  views: number
  inquiries: number
  orders: number
  totalRevenue: number
}

export interface InquiryAnalytics {
  totalInquiries: number
  pendingInquiries: number
  respondedInquiries: number
  closedInquiries: number
}

export interface ProfileViews {
  totalViews: number
  dailyViews: { date: string; views: number }[]
}
