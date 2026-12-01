import { useEffect, useState } from 'react'
import { useAuth } from '../store/auth'
import { getProductPerformance, getInquiryAnalytics, getProfileViews } from '../services/dashboard'
import type { ProductPerformance, InquiryAnalytics, ProfileViews } from '../types'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'

export default function DashboardHome() {
  const { businessId } = useAuth()
  const [perf, setPerf] = useState<ProductPerformance[]>([])
  const [inq, setInq] = useState<InquiryAnalytics | null>(null)
  const [views, setViews] = useState<ProfileViews | null>(null)

  useEffect(() => {
    if (!businessId) return
    getProductPerformance(businessId).then(setPerf).catch(console.error)
    getInquiryAnalytics(businessId).then(setInq).catch(console.error)
    getProfileViews(businessId).then(setViews).catch(console.error)
  }, [businessId])

  if (!businessId) {
    return <div className="max-w-3xl">Set your Business ID in Business page to see analytics.</div>
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card>
          <div className="text-sm text-muted-foreground">Total Inquiries</div>
          <div className="text-3xl font-semibold tracking-tight">{inq?.totalInquiries ?? 0}</div>
        </Card>
        <Card>
          <div className="text-sm text-muted-foreground">Pending</div>
          <div className="text-3xl font-semibold tracking-tight">{inq?.pendingInquiries ?? 0}</div>
        </Card>
        <Card>
          <div className="text-sm text-muted-foreground">Profile Views</div>
          <div className="text-3xl font-semibold tracking-tight">{views?.totalViews ?? 0}</div>
        </Card>
      </div>

      <Card>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Product Revenue</h2>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={perf}>
              <XAxis dataKey="productName" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalRevenue" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Daily Profile Views</h2>
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={views?.dailyViews || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(v) => new Date(v).toLocaleDateString()} />
              <YAxis />
              <Tooltip labelFormatter={(v) => new Date(v as string).toLocaleString()} />
              <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
