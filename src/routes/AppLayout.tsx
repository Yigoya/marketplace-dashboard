import { useEffect, useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/auth'
import { getBusinessesByOwner } from '../services/businesses'
import type { Business } from '../types'
import { LogOut, LayoutDashboard, Package, MessageSquare, ShoppingCart, Building2, Upload, Menu } from 'lucide-react'
import Button from '../components/ui/Button'
import Select from '../components/ui/Select'
import { cn } from '../lib/cn'

export default function AppLayout() {
  const { user, businessId, setBusinessId, clear } = useAuth()
  const [bizList, setBizList] = useState<Business[]>([])
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    async function load() {
      if (!user?.id) return
      const res = await getBusinessesByOwner(user.id, { page: 0, size: 20 })
      const list = res.content || []
      setBizList(list)
      if (!businessId && list.length) setBusinessId(list[0].id)
    }
    load().catch(() => {})
  }, [user?.id])
  return (
    <div className="min-h-screen">
      {/* Topbar */}
      <div className="flex h-16 items-center justify-between border-b bg-white px-4">
        <div className="flex items-center gap-2">
          <button className="sm:hidden" onClick={() => setSidebarOpen((s)=>!s)} aria-label="Toggle menu">
            <Menu size={20} />
          </button>
          <div className="text-lg font-semibold tracking-tight text-primary">Marketplace Dashboard</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 md:flex">
            <label className="text-sm text-gray-500">Business</label>
            <Select
              value={(businessId ?? '').toString()}
              onChange={(e)=> setBusinessId(Number(e.target.value))}
            >
              <option value="" disabled>Select</option>
              {bizList.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </Select>
          </div>
          <div className="text-sm text-gray-700">{user?.name}</div>
          <Button
            variant="outline"
            onClick={() => {
              clear()
              navigate('/login')
            }}
          >
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex">
        {/* Sidebar */}
        <aside className={cn(
          'fixed inset-y-16 left-0 z-40 w-64 -translate-x-full border-r bg-white p-4 transition-transform sm:static sm:translate-x-0',
          sidebarOpen && 'translate-x-0'
        )}>
          <nav className="flex flex-col gap-1">
            <NavLink to="/" end className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><LayoutDashboard size={16}/> Dashboard</NavLink>
            <NavLink to="/products" className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><Package size={16}/> Products</NavLink>
            <NavLink to="/inquiries" className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><MessageSquare size={16}/> Inquiries</NavLink>
            <NavLink to="/orders" className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><ShoppingCart size={16}/> Orders</NavLink>
            <NavLink to="/businesses" className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><Building2 size={16}/> Businesses</NavLink>
            <NavLink to="/bulk-upload" className={({ isActive }) => cn('flex items-center gap-2 rounded px-3 py-2 hover:bg-primary/10', isActive ? 'bg-primary/10 text-primary font-medium border-l-2 border-primary' : 'text-gray-700')}><Upload size={16}/> Bulk Upload</NavLink>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
