import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { Bell, Menu, User, ArrowLeftRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { UserRole } from '@/types'

const roleLabels: Record<string, string> = {
  owner: 'Property Owner',
  tenant: 'Tenant',
  government: 'Government Official',
}

const roleBadgeColors: Record<string, string> = {
  owner: 'bg-blue-100 text-blue-700',
  tenant: 'bg-emerald-100 text-emerald-700',
  government: 'bg-indigo-100 text-indigo-700',
}

export function Header() {
  const { user, activeRole, switchRole } = useAuthStore()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showRoleMenu, setShowRoleMenu] = useState(false)
  const navigate = useNavigate()

  const hasMultipleRoles = user && user.roles.length > 1

  const handleSwitchRole = (role: UserRole) => {
    switchRole(role)
    setShowRoleMenu(false)
    navigate(`/${role}`)
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6">
      <div className="flex items-center gap-4">
        {!sidebarOpen && (
          <button onClick={toggleSidebar} className="rounded-lg p-2 hover:bg-gray-100">
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            Welcome, {user?.firstName} {user?.lastName}
          </h1>
          <p className="text-xs text-muted-foreground">{roleLabels[activeRole || 'tenant']}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Role Switcher */}
        {hasMultipleRoles && (
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${roleBadgeColors[activeRole || 'tenant']}`}>
                {roleLabels[activeRole || 'tenant']}
              </span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            {showRoleMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowRoleMenu(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border bg-white shadow-lg z-50 overflow-hidden">
                  <div className="px-4 py-2 border-b">
                    <p className="text-xs font-medium text-muted-foreground">Switch Role</p>
                  </div>
                  {user?.roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => handleSwitchRole(role)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${
                        role === activeRole ? 'bg-primary/5 text-primary font-medium' : 'text-gray-700'
                      }`}
                    >
                      <ArrowLeftRight className="h-4 w-4" />
                      <span>{roleLabels[role]}</span>
                      {role === activeRole && (
                        <span className="ml-auto text-xs text-primary">Active</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Single role badge (not switchable) */}
        {!hasMultipleRoles && (
          <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${roleBadgeColors[activeRole || 'tenant']}`}>
            {roleLabels[activeRole || 'tenant']}
          </span>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-lg p-2 hover:bg-gray-100"
          >
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute right-1 top-1 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border bg-white shadow-lg z-50">
              <div className="border-b px-4 py-3">
                <p className="font-semibold text-sm">Notifications</p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <div className="border-b px-4 py-3 hover:bg-gray-50">
                  <p className="text-sm font-medium">Payment received</p>
                  <p className="text-xs text-muted-foreground">ETB 25,000 from XYZ Consulting</p>
                  <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                </div>
                <div className="border-b px-4 py-3 hover:bg-gray-50">
                  <p className="text-sm font-medium">Agreement expiring soon</p>
                  <p className="text-xs text-muted-foreground">AGR-2026-000001 expires in 30 days</p>
                  <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                </div>
              </div>
              <div className="px-4 py-2 text-center">
                <button className="text-xs font-medium text-primary hover:underline">View all</button>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-2 rounded-lg border px-3 py-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <User className="h-4 w-4 text-primary" />
          </div>
          <div className="text-sm">
            <p className="font-medium">{user?.firstName}</p>
            <p className="text-xs text-muted-foreground">{roleLabels[activeRole || 'tenant']}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
