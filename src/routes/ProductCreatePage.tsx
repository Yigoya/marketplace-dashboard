import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../store/auth'
import { createProduct } from '../services/products'
import { getAdminServices, type AdminCategoryNode, type AdminServiceNode } from '../services/services'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Textarea from '../components/ui/Textarea'
import Button from '../components/ui/Button'

export default function ProductCreatePage() {
  const { businessId } = useAuth()
  const [newImages, setNewImages] = useState<File[]>([])
  const [serviceTree, setServiceTree] = useState<AdminCategoryNode[]>([])
  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>([])

  useEffect(() => {
    async function loadServices() {
      try { setServiceTree(await getAdminServices()) } catch (e) { console.error('Failed to load services', e) }
    }
    loadServices()
  }, [])

  const marketServices = useMemo(() => {
    const cat = serviceTree.find(c => c.categoryId === 6)
    if (!cat) return [] as AdminServiceNode[]
    const out: AdminServiceNode[] = []
    function walk(node: AdminServiceNode) {
      if (node.serviceId) out.push(node)
      if (Array.isArray(node.services)) node.services.forEach(walk)
    }
    cat.services?.forEach(walk)
    const seen = new Set<number>()
    return out.filter(s => { const id = s.serviceId!; if (seen.has(id)) return false; seen.add(id); return true })
  }, [serviceTree])

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!businessId) return
    const fd = new FormData(e.currentTarget)
    fd.set('businessId', String(businessId))
    newImages.forEach(img=> fd.append('images', img))
    function parseServiceIds(raw: string): number[] {
      if (!raw) return []
      return raw.split(',').map(s=>s.trim()).filter(Boolean).map(Number).filter(n=>Number.isFinite(n))
    }
    const fallback = (fd.get('serviceIds') || '').toString()
    const combined = selectedServiceIds.length ? selectedServiceIds : parseServiceIds(fallback)
    if (combined.length) fd.set('serviceIdsJson', JSON.stringify(combined))
    await createProduct(fd)
    e.currentTarget.reset()
    setNewImages([])
    setSelectedServiceIds([])
    alert('Product created')
  }

  if (!businessId) return <div>Set your Business ID in Business page first.</div>

  return (
    <div className="space-y-6">
      <PageHeader title="Create Product" />
      <Card>
        <form onSubmit={handleCreate} className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Input name="name" placeholder="Name" required />
          <Input name="description" placeholder="Description" className="md:col-span-2" />
          <Input name="price" placeholder="Price" type="number" step="0.01" required />
          <Input name="currency" placeholder="Currency" defaultValue="ETB" />
          <Input name="stockQuantity" placeholder="Stock" type="number" />
          <Input name="minOrderQuantity" placeholder="Min Order" type="number" />
          <Input name="category" placeholder="Category" />
          <Input name="sku" placeholder="SKU" />
          <Select name="isActive" defaultValue="true">
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Select>
          <Textarea name="specifications" placeholder="Specifications" className="md:col-span-2" />

          <div className="md:col-span-3 grid grid-cols-1 gap-2">
            <label className="label">Services (Market)</label>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <Select
                onChange={(e) => {
                  const id = Number(e.target.value)
                  if (!Number.isFinite(id)) return
                  setSelectedServiceIds((prev) => prev.includes(id) ? prev : [...prev, id])
                }}
              >
                <option value="">Select a service...</option>
                {marketServices.map((s) => (
                  <option key={s.serviceId} value={s.serviceId}>{s.name}</option>
                ))}
              </Select>
              <div className="text-xs text-gray-600 self-center">Category fixed to Market (ID 6)</div>
            </div>
            {selectedServiceIds.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedServiceIds.map((id) => (
                  <span key={id} className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-3 py-1 text-xs text-primary">
                    {marketServices.find(s=>s.serviceId===id)?.name || id}
                    <button type="button" className="text-primary" onClick={() => setSelectedServiceIds((prev) => prev.filter(x => x !== id))}>×</button>
                  </span>
                ))}
              </div>
            )}
            <div>
              <label className="label">Or paste IDs (comma-separated)</label>
              <Input name="serviceIds" placeholder="101, 102, 103" />
            </div>
          </div>

          <Input name="images" type="file" multiple className="md:col-span-3" onChange={(e)=> setNewImages(Array.from(e.target.files || []))} />
          {newImages.length>0 && (
            <div className="md:col-span-3 flex flex-wrap gap-2">
              {newImages.map((file, idx)=> (
                <img key={idx} src={URL.createObjectURL(file)} className="h-20 w-20 rounded object-cover" />
              ))}
            </div>
          )}
          <div className="md:col-span-3">
            <Button>Create Product</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
