import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth'
import type { Product } from '../types'
import { deleteProduct, getProductsByBusiness, updateProduct } from '../services/products'
import { getAdminServices, type AdminCategoryNode, type AdminServiceNode } from '../services/services'
import { imageUrl } from '../lib/api'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Pagination from '../components/ui/Pagination'
import EmptyState from '../components/ui/EmptyState'

export default function ProductsPage() {
  const { businessId } = useAuth()
  const [items, setItems] = useState<Product[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [serviceTree, setServiceTree] = useState<AdminCategoryNode[]>([])
  const [filterServiceId, setFilterServiceId] = useState<number | ''>('')
  const [category, setCategory] = useState('')
  const [minPrice, setMinPrice] = useState<string>('')
  const [maxPrice, setMaxPrice] = useState<string>('')
  const [inStock, setInStock] = useState<string>('')
  const [active, setActive] = useState<string>('')
  const navigate = useNavigate()

  async function load() {
    if (!businessId) return
    const res = await getProductsByBusiness(businessId, {
      page,
      size,
      search,
      category: category || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      inStock: inStock || undefined,
      active: active || undefined,
      serviceId: typeof filterServiceId === 'number' ? filterServiceId : undefined,
      sortBy: 'price',
      sortDir: 'asc',
    })
    setItems(res.content || [])
    setTotalPages(res.totalPages || 0)
  }

  useEffect(() => { load().catch(console.error) }, [businessId, page, size, search, category, minPrice, maxPrice, inStock, active, filterServiceId])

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

  if (!businessId) return <div>Set your Business ID in Business page first.</div>

  return (
    <div className="space-y-6">
      <PageHeader title="Products" actions={<Button onClick={()=> navigate('/create-product')}>Create Product</Button>} />

      <Card>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-6">
          <Input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search name" />
          <Input value={category} onChange={(e)=>setCategory(e.target.value)} placeholder="Category" />
          <Input value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} placeholder="Min price" type="number" step="0.01" />
          <Input value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} placeholder="Max price" type="number" step="0.01" />
          <Select value={inStock} onChange={(e)=> setInStock(e.target.value)}>
            <option value="">In stock?</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </Select>
          <Select value={active} onChange={(e)=> setActive(e.target.value)}>
            <option value="">Active?</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Select>
          <Select className="md:col-span-2" value={filterServiceId} onChange={(e)=> setFilterServiceId(e.target.value? Number(e.target.value) : '')}>
            <option value="">Service (Market)</option>
            {marketServices.map((s)=> (<option key={s.serviceId} value={s.serviceId}>{s.name}</option>))}
          </Select>
        </div>
      </Card>

      {items.length === 0 ? (
        <EmptyState title="No products" description="Try adjusting filters or create a new product." />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <Card key={p.id}>
              <div className="flex items-center justify-between">
                <Link to={`/products/${p.id}`} className="font-medium hover:underline">{p.name}</Link>
                <span className="text-sm">{p.currency} {p.price}</span>
              </div>
              {p.images?.length ? (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {p.images.slice(0,3).map((img, idx)=> (
                    <img key={idx} src={imageUrl(img)} className="h-20 w-full rounded object-cover" />
                  ))}
                </div>
              ) : null}
              <div className="text-sm text-gray-600">{p.description}</div>
              <div className="mt-3 flex gap-2">
                <Button
                  variant="outline"
                onClick={async ()=>{
                  const fd = new FormData()
                  fd.set('name', p.name)
                  fd.set('description', p.description || '')
                  fd.set('price', String(p.price))
                  fd.set('currency', p.currency)
                  fd.set('stockQuantity', String(p.stockQuantity))
                  fd.set('minOrderQuantity', String(p.minOrderQuantity))
                  fd.set('category', p.category || '')
                  fd.set('sku', p.sku || '')
                  fd.set('isActive', String(p.active))
                  fd.set('businessId', String(p.businessId))
                  fd.set('specifications', p.specifications || '')
                  fd.set('serviceIdsJson', JSON.stringify(p.serviceIds || []))
                  await updateProduct(p.id, fd)
                  await load()
                }}
                >Quick Save</Button>
                <Button variant="danger" onClick={async ()=>{ await deleteProduct(p.id); await load() }}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPrev={()=>setPage((p)=>Math.max(0,p-1))} onNext={()=>setPage((p)=>p+1)} />
    </div>
  )
}
