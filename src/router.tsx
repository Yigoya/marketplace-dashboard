import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import type { ReactElement } from 'react'
import { useAuth } from './store/auth.ts'
import LoginPage from './routes/LoginPage.tsx'
import RegisterPage from './routes/RegisterPage.tsx'
import AppLayout from './routes/AppLayout.tsx'
import DashboardHome from './routes/DashboardHome.tsx'
import BusinessesPage from './routes/BusinessesPage.tsx'
import ProductsPage from './routes/ProductsPage.tsx'
import ProductCreatePage from './routes/ProductCreatePage.tsx'
import ProductDetailPage from './routes/ProductDetailPage.tsx'
import InquiriesPage from './routes/InquiriesPage.tsx'
import OrdersPage from './routes/OrdersPage.tsx'
import BusinessProfilePage from './routes/BusinessProfilePage.tsx'
import BulkUploadPage from './routes/BulkUploadPage.tsx'

function Protected({ children }: { children: ReactElement }) {
  const { token } = useAuth()
  if (!token) return <Navigate to="/login" replace />
  return children
}

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: (
      <Protected>
        <AppLayout />
      </Protected>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'businesses', element: <BusinessesPage /> },
  { path: 'products', element: <ProductsPage /> },
  { path: 'create-product', element: <ProductCreatePage /> },
  { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'inquiries', element: <InquiriesPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'business', element: <BusinessProfilePage /> },
      { path: 'bulk-upload', element: <BulkUploadPage /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
