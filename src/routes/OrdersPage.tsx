import { useEffect, useState } from 'react'
import { useAuth } from '../store/auth'
import { getOrdersByBusiness, updateOrderStatus } from '../services/orders'
import type { OrderItem } from '../types'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pagination from '../components/ui/Pagination'

export default function OrdersPage() {
  const { businessId } = useAuth()
  const [items, setItems] = useState<OrderItem[]>([])
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [totalPages, setTotalPages] = useState(0)

  async function load() {
    if (!businessId) return
    const res = await getOrdersByBusiness(businessId, { page, size })
    setItems(res.content || [])
    setTotalPages(res.totalPages || 0)
  }

  useEffect(() => { load().catch(console.error) }, [businessId, page, size])

  if (!businessId) return <div>Set your Business ID in Business page first.</div>

  return (
    <div className="space-y-6">
      <PageHeader title="Orders" />
      <div className="grid grid-cols-1 gap-4">
        {items.map((o) => (
          <Card key={o.id}>
            <div className="flex items-center justify-between">
              <div className="font-medium">Order #{o.id}</div>
              <div className="text-sm">{new Date(o.orderDate).toLocaleString()}</div>
            </div>
            <div className="text-sm text-gray-600">Qty: {o.quantity} | Total: {o.totalAmount}</div>
            <div className="mt-2 text-xs text-gray-500">Status: {o.status}</div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" onClick={async ()=>{ await updateOrderStatus(o.id, 'CONFIRMED'); await load() }}>Confirm</Button>
              <Button variant="outline" onClick={async ()=>{ await updateOrderStatus(o.id, 'SHIPPED'); await load() }}>Ship</Button>
            </div>
          </Card>
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} onPrev={()=>setPage((p)=>Math.max(0,p-1))} onNext={()=>setPage((p)=>p+1)} />
    </div>
  )
}
