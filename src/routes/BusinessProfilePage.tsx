import { useEffect, useState } from 'react'
import { useAuth } from '../store/auth'
import { getBusiness, updateBusiness, verifyBusiness } from '../services/businesses'
import type { Business } from '../types'
import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Button from '../components/ui/Button'

export default function BusinessProfilePage() {
  const { businessId, setBusinessId } = useAuth()
  const [biz, setBiz] = useState<Business | null>(null)
  const [idInput, setIdInput] = useState<string>(businessId ? String(businessId) : '')

  useEffect(() => {
    if (!businessId) return setBiz(null)
    getBusiness(businessId).then(setBiz).catch(()=>setBiz(null))
  }, [businessId])

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!businessId) return
    const form = new FormData(e.currentTarget)
    const payload: Record<string, unknown> = {
      name: form.get('name') || biz?.name,
      description: form.get('description') || biz?.description,
      phoneNumber: form.get('phoneNumber') || biz?.phoneNumber,
      email: form.get('email') || biz?.email,
      website: form.get('website') || biz?.website,
      isVerified: biz?.isVerified,
      isFeatured: biz?.isFeatured,
    }
    const updated = await updateBusiness(businessId, payload)
    setBiz(updated)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Business Profile" />
      <Card>
        <h2 className="mb-2 text-lg font-semibold text-primary">Set Business ID</h2>
        <div className="flex gap-2">
          <Input value={idInput} onChange={(e)=>setIdInput(e.target.value)} placeholder="e.g. 1" className="w-40" />
          <Button variant="secondary" onClick={()=>{ const id = Number(idInput); if (!Number.isNaN(id)) setBusinessId(id) }}>Save</Button>
        </div>
      </Card>

      {businessId && (
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Business Profile</h2>
          <form onSubmit={handleSave} className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <Input name="name" defaultValue={biz?.name} placeholder="Name" />
            <Input name="email" defaultValue={biz?.email} placeholder="Email" />
            <Input name="phoneNumber" defaultValue={biz?.phoneNumber} placeholder="Phone" />
            <Input name="website" defaultValue={biz?.website} placeholder="Website" />
            <Textarea name="description" defaultValue={biz?.description} placeholder="Description" className="md:col-span-2" />
            <div className="md:col-span-2 flex gap-2">
              <Button>Save Changes</Button>
              <Button type="button" variant="outline" onClick={async ()=>{ if (businessId) { await verifyBusiness(businessId); const b = await getBusiness(businessId); setBiz(b) } }}>Verify</Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  )
}
