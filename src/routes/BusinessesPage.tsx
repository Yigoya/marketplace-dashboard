import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../store/auth'
import { createBusiness, getBusinessesByOwner } from '../services/businesses'
import type { Business } from '../types'
import { useNavigate } from 'react-router-dom'
import { getAdminServices, type AdminCategoryNode, type AdminServiceNode } from '../services/services'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Select from '../components/ui/Select'

export default function BusinessesPage() {
  const { user, businessId, setBusinessId } = useAuth()
  const [items, setItems] = useState<Business[]>([])
  const [page, setPage] = useState(0)
  const [size] = useState(10)
  const [totalPages, setTotalPages] = useState(0)
  const navigate = useNavigate()
  const [serviceTree, setServiceTree] = useState<AdminCategoryNode[]>([])
  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>([])

  async function load() {
    if (!user?.id) return
    const res = await getBusinessesByOwner(user.id, { page, size })
    setItems(res.content || [])
    setTotalPages(res.totalPages || 0)
  }

  useEffect(() => { load().catch(console.error) }, [user?.id, page, size])

  useEffect(() => {
    async function loadServices() {
      try {
        const cats = await getAdminServices()
        setServiceTree(cats)
      } catch (e) {
        console.error('Failed to load services', e)
      }
    }
    loadServices()
  }, [])

  const marketServices = useMemo(() => {
    const cat = serviceTree.find(c => c.categoryId === 6)
    if (!cat) return [] as AdminServiceNode[]
    // Flatten tree to leaf services with serviceId
    const out: AdminServiceNode[] = []
    function walk(node: AdminServiceNode) {
      if (node.serviceId) out.push(node)
      if (Array.isArray(node.services)) node.services.forEach(walk)
    }
    cat.services?.forEach(walk)
    // De-duplicate by serviceId
    const seen = new Set<number>()
    return out.filter(s => {
      const id = s.serviceId!
      if (seen.has(id)) return false
      seen.add(id)
      return true
    })
  }, [serviceTree])

  async function onCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    // Build structured JSON fields from friendly inputs
    const location = {
      street: (form.get('location.street') || '').toString().trim() || undefined,
      city: (form.get('location.city') || '').toString().trim() || undefined,
      state: (form.get('location.state') || '').toString().trim() || undefined,
      postalCode: (form.get('location.postalCode') || '').toString().trim() || undefined,
      country: (form.get('location.country') || '').toString().trim() || undefined,
      name: (form.get('location.name') || '').toString().trim() || undefined,
    }

    const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'] as const
    type Day = typeof days[number]
    const openingHours: Record<Day, { open: string; close: string } | undefined> = {
      monday: undefined, tuesday: undefined, wednesday: undefined, thursday: undefined, friday: undefined, saturday: undefined, sunday: undefined,
    }
    for (const d of days) {
      const open = (form.get(`opening.${d}.open`) || '').toString().trim()
      const close = (form.get(`opening.${d}.close`) || '').toString().trim()
      if (open && close) openingHours[d] = { open, close }
    }

    const social: Record<string, string> = {}
    const socialFields = ['facebook','instagram','twitter','tiktok','linkedin','youtube']
    for (const s of socialFields) {
      const val = (form.get(`social.${s}`) || '').toString().trim()
      if (val) social[s] = val
    }

    function parseServiceIds(raw: string): number[] {
      if (!raw) return []
      return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => Number(s))
        .filter((n) => Number.isFinite(n))
    }
    const serviceIds = parseServiceIds((form.get('serviceIds') || '').toString())

    const payload: Record<string, unknown> = {
      ownerId: user?.id,
      name: form.get('name'),
      description: form.get('description'),
      categoryIds: [],
      phoneNumber: form.get('phoneNumber'),
      email: form.get('email'),
      website: form.get('website'),
      isVerified: false,
      isFeatured: false,
    }

    // Only attach JSON fields if they have content
    const hasLocation = Object.values(location).some(v => !!v)
    if (hasLocation) payload.locationJson = JSON.stringify(location)

    const compactOpening: Record<string, { open: string; close: string }> = {}
    for (const d of days) { if (openingHours[d]) compactOpening[d] = openingHours[d]! }
    if (Object.keys(compactOpening).length) payload.openingHoursJson = JSON.stringify(compactOpening)

    if (Object.keys(social).length) payload.socialMediaJson = JSON.stringify(social)

  const combinedServiceIds = selectedServiceIds.length ? selectedServiceIds : serviceIds
  if (combinedServiceIds.length) payload.serviceIdsJson = JSON.stringify(combinedServiceIds)

    const created = await createBusiness(payload)
    setBusinessId(created.id)
    navigate('/')
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Businesses" />
      <Card>
        <h2 className="mb-3 text-lg font-semibold text-primary">Your Businesses</h2>
        {items.length === 0 && (
          <p className="text-sm text-gray-600">No businesses yet. Create one below.</p>
        )}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map(b => (
            <Card key={b.id} className={businessId===b.id? 'border-primary' : ''}>
              <div className="flex items-center justify-between">
                <div className="font-medium">{b.name}</div>
                {b.verified && <span className="text-xs text-green-600">Verified</span>}
              </div>
              <div className="text-sm text-gray-600">{b.description}</div>
              <div className="mt-2 text-xs text-gray-500">{b.email} • {b.phoneNumber}</div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" onClick={()=>{ setBusinessId(b.id); navigate('/') }}>Use in Dashboard</Button>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Button variant="outline" disabled={page===0} onClick={()=>setPage((p)=>Math.max(0,p-1))}>Prev</Button>
          <span className="text-sm">Page {page+1} / {Math.max(totalPages, 1)}</span>
          <Button variant="outline" disabled={page+1>=totalPages} onClick={()=>setPage((p)=>p+1)}>Next</Button>
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold text-primary">Create Business</h2>
        <form onSubmit={onCreate} className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div>
              <label className="label">Business Name</label>
              <Input name="name" placeholder="Biz name" required />
            </div>
            <div>
              <label className="label">Email</label>
              <Input name="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="label">Phone</label>
              <Input name="phoneNumber" placeholder="+251 ..." />
            </div>
            <div>
              <label className="label">Website</label>
              <Input name="website" placeholder="https://example.com" />
            </div>
            <div className="md:col-span-2">
              <label className="label">Description</label>
              <Textarea name="description" placeholder="Short description" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-gray-700">Location</h3>
            </div>
            <div>
              <label className="label">Street</label>
              <Input name="location.street" placeholder="123 Main St" />
            </div>
            <div>
              <label className="label">City</label>
              <Input name="location.city" placeholder="Addis Ababa" />
            </div>
            <div>
              <label className="label">State/Region</label>
              <Input name="location.state" placeholder="Addis Ababa" />
            </div>
            <div>
              <label className="label">Postal Code</label>
              <Input name="location.postalCode" placeholder="1000" />
            </div>
            <div>
              <label className="label">Country</label>
              <Input name="location.country" placeholder="Ethiopia" />
            </div>
            <div>
              <label className="label">Location Name</label>
              <Input name="location.name" placeholder="HQ, Warehouse, etc." />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-gray-700">Opening hours</h3>
            </div>
            {['monday','tuesday','wednesday','thursday','friday','saturday','sunday'].map((d) => (
              <div key={d} className="grid grid-cols-2 items-end gap-2">
                <div>
                  <label className="label capitalize">{d} open</label>
                  <Input name={`opening.${d}.open`} type="time" />
                </div>
                <div>
                  <label className="label">close</label>
                  <Input name={`opening.${d}.close`} type="time" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-gray-700">Social media</h3>
            </div>
            <div>
              <label className="label">Facebook</label>
              <Input name="social.facebook" placeholder="https://facebook.com/yourbiz" />
            </div>
            <div>
              <label className="label">Instagram</label>
              <Input name="social.instagram" placeholder="https://instagram.com/yourbiz" />
            </div>
            <div>
              <label className="label">Twitter/X</label>
              <Input name="social.twitter" placeholder="https://x.com/yourbiz" />
            </div>
            <div>
              <label className="label">TikTok</label>
              <Input name="social.tiktok" placeholder="https://tiktok.com/@yourbiz" />
            </div>
            <div>
              <label className="label">LinkedIn</label>
              <Input name="social.linkedin" placeholder="https://linkedin.com/company/yourbiz" />
            </div>
            <div>
              <label className="label">YouTube</label>
              <Input name="social.youtube" placeholder="https://youtube.com/@yourbiz" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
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
                {selectedServiceIds.map((id) => {
                  const svc = marketServices.find(s => s.serviceId === id)
                  return (
                    <span key={id} className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary/10 px-3 py-1 text-xs text-primary">
                      {svc?.name || id}
                      <button type="button" className="text-primary" onClick={() => setSelectedServiceIds((prev) => prev.filter(x => x !== id))}>×</button>
                    </span>
                  )
                })}
              </div>
            )}
            <div>
              <label className="label">Or paste IDs (comma-separated)</label>
              <Input name="serviceIds" placeholder="101, 102, 103" />
            </div>
          </div>
          <div className="md:col-span-2">
            <Button>Create Business</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
