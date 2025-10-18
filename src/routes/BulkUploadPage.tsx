import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../store/auth'
import { bulkUploadProducts } from '../services/dashboard'
import { getAdminServices, type AdminCategoryNode, type AdminServiceNode } from '../services/services'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Button from '../components/ui/Button'

type Draft = {
  name: string
  description?: string
  price: string
  currency: string
  stockQuantity: string
  minOrderQuantity: string
  category?: string
  sku?: string
  specifications?: string
  active: boolean
  serviceIds: number[]
}

const emptyDraft = (): Draft => ({
  name: '',
  description: '',
  price: '',
  currency: 'ETB',
  stockQuantity: '0',
  minOrderQuantity: '1',
  category: '',
  sku: '',
  specifications: '',
  active: true,
  serviceIds: [],
})

export default function BulkUploadPage() {
  const { businessId } = useAuth()
  const [rows, setRows] = useState<Draft[]>([emptyDraft()])
  const [message, setMessage] = useState<string>('')
  const [serviceTree, setServiceTree] = useState<AdminCategoryNode[]>([])
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function load() {
      try { setServiceTree(await getAdminServices()) } catch (e) { console.error(e) }
    }
    load()
  }, [])

  const marketServices = useMemo(() => {
    const cat = serviceTree.find(c => c.categoryId === 6)
    if (!cat) return [] as AdminServiceNode[]
    const out: AdminServiceNode[] = []
    function walk(node: AdminServiceNode) {
      if (node.serviceId) out.push(node)
      if (node.services?.length) node.services.forEach(walk)
    }
    cat.services?.forEach(walk)
    const seen = new Set<number>()
    return out.filter(s => { const id = s.serviceId!; if (seen.has(id)) return false; seen.add(id); return true })
  }, [serviceTree])

  if (!businessId) return <div>Set your Business ID in Business page first.</div>

  function updateRow(i: number, patch: Partial<Draft>) {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, ...patch } : r)))
  }
  function removeRow(i: number) {
    setRows((prev) => prev.filter((_, idx) => idx !== i))
  }
  function addRow() {
    setRows((prev) => [...prev, emptyDraft()])
  }

  async function submit() {
    setMessage('')
    if (!businessId) return
    // basic validation
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i]
      if (!r.name.trim()) { setMessage(`Row ${i + 1}: name is required`); return }
      if (r.price === '' || isNaN(Number(r.price))) { setMessage(`Row ${i + 1}: price is required`); return }
    }
    const products = rows.map((r) => ({
      name: r.name.trim(),
      description: r.description?.trim() || undefined,
      price: Number(r.price),
      currency: r.currency || 'ETB',
      stockQuantity: Number(r.stockQuantity || '0'),
      minOrderQuantity: Number(r.minOrderQuantity || '1'),
      category: r.category?.trim() || undefined,
      sku: r.sku?.trim() || undefined,
      active: !!r.active,
      businessId,
      specifications: r.specifications?.trim() || undefined,
      serviceIds: r.serviceIds,
    }))

    try {
      setSubmitting(true)
      await bulkUploadProducts(businessId, { products })
      setMessage('Uploaded successfully')
      setRows([emptyDraft()])
    } catch (e: any) {
      setMessage(e?.message || 'Upload failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Bulk Upload Products" />
      <div className="text-sm text-gray-600">Category fixed to Market (ID 6)</div>

      <div className="space-y-4">
        {rows.map((r, i) => (
          <Card key={i}>
            <div className="mb-2 flex items-center justify-between">
              <div className="font-medium">Product #{i + 1}</div>
              <Button variant="outline" onClick={() => removeRow(i)} disabled={rows.length === 1}>Remove</Button>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <Input placeholder="Name*" value={r.name} onChange={(e)=>updateRow(i,{name:e.target.value})} />
              <Input placeholder="Price*" type="number" step="0.01" value={r.price} onChange={(e)=>updateRow(i,{price:e.target.value})} />
              <Input placeholder="Currency" value={r.currency} onChange={(e)=>updateRow(i,{currency:e.target.value})} />
              <Input placeholder="Stock" type="number" value={r.stockQuantity} onChange={(e)=>updateRow(i,{stockQuantity:e.target.value})} />
              <Input placeholder="Min Order" type="number" value={r.minOrderQuantity} onChange={(e)=>updateRow(i,{minOrderQuantity:e.target.value})} />
              <Input placeholder="Category" value={r.category} onChange={(e)=>updateRow(i,{category:e.target.value})} />
              <Input placeholder="SKU" value={r.sku} onChange={(e)=>updateRow(i,{sku:e.target.value})} />
              <Input className="md:col-span-2" placeholder="Description" value={r.description} onChange={(e)=>updateRow(i,{description:e.target.value})} />
              <Input className="md:col-span-3" placeholder="Specifications" value={r.specifications} onChange={(e)=>updateRow(i,{specifications:e.target.value})} />
              <div className="flex items-center gap-3">
                <label className="label">Active</label>
                <input type="checkbox" checked={r.active} onChange={(e)=>updateRow(i,{active:e.target.checked})} />
              </div>

              <div className="md:col-span-3 space-y-2">
                <label className="label">Services (Market)</label>
                <div className="flex flex-wrap gap-2">
                  {r.serviceIds.map((id) => {
                    const svc = marketServices.find(s => s.serviceId === id)
                    return (
                      <span key={id} className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-3 py-1 text-xs text-primary">
                        {svc?.name || id}
                        <button type="button" className="text-primary" onClick={() => updateRow(i, { serviceIds: r.serviceIds.filter(x => x !== id) })}>×</button>
                      </span>
                    )
                  })}
                </div>
                <Select className="md:w-1/2" value="" onChange={(e) => {
                  const id = Number(e.target.value)
                  if (!Number.isFinite(id)) return
                  if (!r.serviceIds.includes(id)) updateRow(i, { serviceIds: [...r.serviceIds, id] })
                }}>
                  <option value="">Select a service...</option>
                  {marketServices.map((s) => (
                    <option key={s.serviceId} value={s.serviceId}>{s.name}</option>
                  ))}
                </Select>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={addRow}>Add another product</Button>
        <Button onClick={submit} disabled={submitting}>{submitting ? 'Submitting…' : 'Submit All'}</Button>
      </div>

      {message && <div className="text-sm text-gray-700">{message}</div>}
    </div>
  )
}
