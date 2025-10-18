import { useEffect, useState } from 'react'
import { useAuth } from '../store/auth'
import { getInquiriesByBusiness, respondToInquiry } from '../services/inquiries'
import type { Inquiry } from '../types'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pagination from '../components/ui/Pagination'

export default function InquiriesPage() {
  const { businessId } = useAuth()
  const [items, setItems] = useState<Inquiry[]>([])
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [totalPages, setTotalPages] = useState(0)

  async function load() {
    if (!businessId) return
    const res = await getInquiriesByBusiness(businessId, { page, size })
    const content = Array.isArray(res) ? res : (res.content || [])
    const tp = Array.isArray(res) ? 1 : (res.totalPages || 1)
    setItems(content)
    setTotalPages(tp)
  }

  useEffect(() => { load().catch(console.error) }, [businessId, page, size])

  if (!businessId) return <div>Set your Business ID in Business page first.</div>

  return (
    <div className="space-y-6">
      <PageHeader title="Inquiries" />
      <div className="grid grid-cols-1 gap-4">
        {items.map((q) => (
          <Card key={q.id}>
            <div className="font-medium">{q.subject}</div>
            <div className="text-sm text-gray-600">{q.message}</div>
            <div className="mt-2 text-xs text-gray-500">Status: {q.status}</div>
            <div className="mt-3 flex gap-2">
              <Button variant="outline" onClick={async ()=>{ await respondToInquiry(q.id, { responseMessage: 'Thank you! Will contact you shortly.', status: 'RESPONDED' }); await load() }}>Quick Respond</Button>
            </div>
          </Card>
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} onPrev={()=>setPage((p)=>Math.max(0,p-1))} onNext={()=>setPage((p)=>p+1)} />
    </div>
  )
}
