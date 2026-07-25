import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types'
import {
  Home,
  Building2,
  Users,
  FileText,
  CreditCard,
  BarChart3,
  Shield,
  Receipt,
  AlertTriangle,
  LogOut,
  ChevronLeft,
  Search,
  DollarSign,
  ClipboardList,
  ArrowLeftRight,
} from 'lucide-react'

const ownerLinks = [
  { to: '/owner', icon: Home, label: 'Dashboard' },
  { to: '/owner/buildings', icon: Building2, label: 'Buildings' },
  { to: '/owner/tenants', icon: Users, label: 'Tenants' },
  { to: '/owner/agreements', icon: FileText, label: 'Agreements' },
  { to: '/owner/payments', icon: CreditCard, label: 'Payments' },
  { to: '/owner/reports', icon: BarChart3, label: 'Reports' },
]

const tenantLinks = [
  { to: '/tenant', icon: Home, label: 'Dashboard' },
  { to: '/tenant/browse', icon: Search, label: 'Browse Properties' },
  { to: '/tenant/agreement', icon: FileText, label: 'My Agreement' },
  { to: '/tenant/payments', icon: CreditCard, label: 'Payments' },
  { to: '/tenant/receipts', icon: Receipt, label: 'Receipts' },
]

const governmentLinks = [
  { to: '/government', icon: Home, label: 'Dashboard' },
  { to: '/government/properties', icon: Building2, label: 'Properties' },
  { to: '/government/agreements', icon: FileText, label: 'Agreements' },
  { to: '/government/transactions', icon: CreditCard, label: 'Transactions' },
  { to: '/government/tax-rules', icon: DollarSign, label: 'Tax Rules' },
  { to: '/government/tax-obligations', icon: ClipboardList, label: 'Tax Obligations' },
  { to: '/government/reports', icon: BarChart3, label: 'Reports' },
  { to: '/government/fraud', icon: AlertTriangle, label: 'Fraud Detection' },
  { to: '/government/audit', icon: Shield, label: 'Audit Logs' },
]

const roleLinks: Record<string, typeof ownerLinks> = {
  owner: ownerLinks,
  tenant: tenantLinks,
  government: governmentLinks,
}

const roleTitles: Record<string, string> = {
  owner: 'Owner Portal',
  tenant: 'Tenant Portal',
  government: 'Government Portal',
}

const roleColors: Record<string, string> = {
  owner: 'bg-blue-600',
  tenant: 'bg-emerald-600',
  government: 'bg-indigo-700',
}

export function Sidebar() {
  const { user, logout, activeRole, switchRole } = useAuthStore()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const navigate = useNavigate()
  const links = roleLinks[activeRole || 'tenant']
  const hasMultipleRoles = user && user.roles.length > 1

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleSwitchRole = () => {
    if (!user || !hasMultipleRoles) return
    const otherRoles = user.roles.filter((r) => r !== activeRole)
    const nextRole = otherRoles[0]
    if (nextRole) {
      switchRole(nextRole)
      navigate(`/${nextRole}`)
    }
  }

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r bg-gray-900 text-white transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-gray-800 px-4">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-bold text-sm">
              RF
            </div>
            <span className="font-semibold text-lg">RentFlow</span>
          </div>
        )}
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-1.5 hover:bg-gray-800 text-gray-400"
        >
          <ChevronLeft className={cn('h-5 w-5 transition-transform', !sidebarOpen && 'rotate-180')} />
        </button>
      </div>

      {sidebarOpen && (
        <div className="px-4 py-3 border-b border-gray-800">
          <p className="text-xs text-gray-500 uppercase tracking-wider">{roleTitles[activeRole || 'tenant']}</p>
          {hasMultipleRoles && (
            <button
              onClick={handleSwitchRole}
              className="mt-2 flex items-center gap-2 w-full rounded-lg bg-gray-800 px-3 py-2 text-xs font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Switch to {user.roles.filter((r) => r !== activeRole)[0] === 'owner' ? 'Owner' : user.roles.filter((r) => r !== activeRole)[0] === 'tenant' ? 'Tenant' : 'Government'}
            </button>
          )}
        </div>
      )}

      {/* Role badge when collapsed */}
      {!sidebarOpen && hasMultipleRoles && (
        <div className="flex justify-center py-2 border-b border-gray-800">
          <button
            onClick={handleSwitchRole}
            className="rounded-lg p-2 bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white transition-colors"
            title="Switch Role"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <nav className="flex flex-col gap-1 p-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === `/${activeRole}`}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                !sidebarOpen && 'justify-center'
              )
            }
          >
            <link.icon className="h-5 w-5 flex-shrink-0" />
            {sidebarOpen && <span>{link.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-800 p-3">
        <button
          onClick={handleLogout}
          className={cn(
            'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-red-400 transition-colors',
            !sidebarOpen && 'justify-center'
          )}
        >
          <LogOut className="h-5 w-5" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
