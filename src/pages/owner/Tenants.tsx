import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter, Modal } from '@/components/shared'
import { mockUsers } from '@/lib/mockData'
import { useState } from 'react'
import { User, Plus, Mail, Phone, Building2 } from 'lucide-react'

const tenants = mockUsers.filter((u) => u.roles.includes('tenant'))

export function Tenants() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newTenant, setNewTenant] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    businessName: '',
    tin: '',
    businessType: '',
  })

  const filteredTenants = tenants.filter(
    (t) =>
      t.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.businessName?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Tenants</h2>
            <p className="text-muted-foreground">Manage your registered tenants</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Add Tenant
          </button>
        </div>

        <SearchFilter placeholder="Search tenants..." onSearch={setSearchQuery} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTenants.map((tenant) => (
            <div key={tenant.id} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
                <StatusBadge status="verified" />
              </div>
              <h3 className="font-semibold text-lg mb-1">{tenant.firstName} {tenant.lastName}</h3>
              {tenant.businessName && <p className="text-sm text-muted-foreground mb-3">{tenant.businessName}</p>}
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{tenant.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{tenant.phone}</span>
                </div>
                {tenant.tin && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    <span>TIN: {tenant.tin}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add Tenant">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">First Name</label>
                <input
                  type="text"
                  value={newTenant.firstName}
                  onChange={(e) => setNewTenant({ ...newTenant, firstName: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Last Name</label>
                <input
                  type="text"
                  value={newTenant.lastName}
                  onChange={(e) => setNewTenant({ ...newTenant, lastName: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={newTenant.email}
                onChange={(e) => setNewTenant({ ...newTenant, email: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Phone</label>
              <input
                type="tel"
                value={newTenant.phone}
                onChange={(e) => setNewTenant({ ...newTenant, phone: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Business Name</label>
              <input
                type="text"
                value={newTenant.businessName}
                onChange={(e) => setNewTenant({ ...newTenant, businessName: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">TIN</label>
                <input
                  type="text"
                  value={newTenant.tin}
                  onChange={(e) => setNewTenant({ ...newTenant, tin: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Business Type</label>
                <input
                  type="text"
                  value={newTenant.businessType}
                  onChange={(e) => setNewTenant({ ...newTenant, businessType: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowAddModal(false)} className="flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
                Add Tenant
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  )
}
