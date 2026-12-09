import Loader from '@/components/common/Loader'
import { useAuthActions } from '@convex-dev/auth/react'
import { ArrowSquareOutIcon, GearIcon, PackageIcon, SignOutIcon, SquaresFourIcon, StarIcon, TagIcon } from '@phosphor-icons/react'
import { useConvexAuth, useQuery } from 'convex/react'
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useCatalog } from '@/store/catalog'
import { api } from '../../../convex/_generated/api'
import Logo from './Logo'

const links = [
  { to: '/admin', label: 'Dashboard', icon: SquaresFourIcon, end: true },
  { to: '/admin/products', label: 'Products', icon: PackageIcon },
  { to: '/admin/categories', label: 'Categories', icon: TagIcon },
  { to: '/admin/reviews', label: 'Reviews', icon: StarIcon },
  { to: '/admin/settings', label: 'Settings', icon: GearIcon },
]

const item = 'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold'

export default function AdminLayout() {
  const { isLoading, isAuthenticated } = useConvexAuth()
  const isAdmin = useQuery(api.admin.isAdmin, isAuthenticated ? {} : 'skip')
  const ready = useCatalog((s) => s.ready)
  const { signOut } = useAuthActions()

  if (!isLoading && !isAuthenticated) return <Navigate to="/admin/login" replace />
  if (isLoading || isAdmin === undefined || !ready) return <Loader className="min-h-screen" />

  if (!isAdmin) {
    return (
      <div className="space-y-4 p-8">
        <p>This account is not the admin. Check ADMIN_EMAIL in the Convex dashboard.</p>
        <Button onClick={() => void signOut()}>Log out</Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-clip lg:flex">
      {/* Phone: logo and two icons on top, five tabs fixed at the bottom. Large screen: sidebar. */}
      <aside className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-foreground p-3 text-background lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-4 lg:p-4">
        <div className="min-w-0"><Logo light /></div>
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 gap-1 border-t border-background/15 bg-foreground px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 lg:static lg:flex lg:flex-col lg:border-0 lg:bg-transparent lg:p-0">
          {links.map(({ icon: Icon, ...l }) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `${item} max-lg:flex-col max-lg:rounded-xl max-lg:gap-1 max-lg:px-1 max-lg:py-2 max-lg:min-w-0 max-lg:text-[10px] ${isActive ? 'bg-background text-foreground' : 'hover-brand opacity-75 hover:opacity-100'}`
              }
            >
              <Icon size={20} /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex gap-1 lg:mt-auto lg:flex-col lg:border-t lg:border-background/15 lg:pt-3">
          <Link to="/" aria-label="View website" className={`${item} hover-brand`}>
            <ArrowSquareOutIcon size={20} /> <span className="max-lg:hidden">View website</span>
          </Link>
          <button type="button" aria-label="Log out" onClick={() => void signOut()} className={`${item} hover-brand`}>
            <SignOutIcon size={20} /> <span className="max-lg:hidden">Log out</span>
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 pb-24 md:p-8 lg:pb-8">
        <Outlet />
      </main>
    </div>
  )
}
