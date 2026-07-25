import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter, Modal } from '@/components/shared'
import { mockAgreements } from '@/lib/mockAgreements'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useState } from 'react'
import { FileText, Plus, Eye, Edit, Download } from 'lucide-react'

export function Agreements() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAgreement, setSelectedAgreement] = useState<typeof mockAgreements[0] | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filtered = mockAgreements.filter(
    (a) =>
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tenant.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.building.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Rental Agreements</h2>
            <p className="text-muted-foreground">Manage all rental agreements</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Create Agreement
          </button>
        </div>

        <SearchFilter placeholder="Search agreements..." onSearch={setSearchQuery} />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Agreement ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Tenant</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Property</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Office</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Monthly Rent</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Period</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((agreement) => (
                <tr key={agreement.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                  <td className="px-6 py-3 font-mono text-xs">{agreement.id}</td>
                  <td className="px-6 py-3">{agreement.tenant.firstName} {agreement.tenant.lastName}</td>
                  <td className="px-6 py-3">{agreement.building.name}</td>
                  <td className="px-6 py-3">{agreement.room.number}</td>
                  <td className="px-6 py-3 font-medium">{formatCurrency(agreement.monthlyRent)}</td>
                  <td className="px-6 py-3 text-muted-foreground">{formatDate(agreement.startDate)} - {formatDate(agreement.endDate)}</td>
                  <td className="px-6 py-3"><StatusBadge status={agreement.status} /></td>
                  <td className="px-6 py-3">
                    <div className="flex gap-1">
                      <button
                        onClick={() => setSelectedAgreement(agreement)}
                        className="rounded-lg p-1.5 hover:bg-gray-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-gray-100">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-gray-100">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* View Agreement Detail */}
        <Modal open={!!selectedAgreement} onClose={() => setSelectedAgreement(null)} title="Rental Agreement" maxWidth="max-w-2xl">
          {selectedAgreement && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Agreement ID</p>
                    <p className="font-mono font-medium">{selectedAgreement.id}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <StatusBadge status={selectedAgreement.status} />
                  </div>
                  <div>
                    <p className="text-muted-foreground">Landlord</p>
                    <p className="font-medium">{selectedAgreement.landlord.businessName || `${selectedAgreement.landlord.firstName} ${selectedAgreement.landlord.lastName}`}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Tenant</p>
                    <p className="font-medium">{selectedAgreement.tenant.businessName || `${selectedAgreement.tenant.firstName} ${selectedAgreement.tenant.lastName}`}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Building</p>
                    <p className="font-medium">{selectedAgreement.building.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Office</p>
                    <p className="font-medium">Office {selectedAgreement.room.number}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Monthly Rent</p>
                    <p className="font-medium text-lg">{formatCurrency(selectedAgreement.monthlyRent)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Due Date</p>
                    <p className="font-medium">{selectedAgreement.dueDate}th of each month</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Start Date</p>
                    <p className="font-medium">{formatDate(selectedAgreement.startDate)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">End Date</p>
                    <p className="font-medium">{formatDate(selectedAgreement.endDate)}</p>
                  </div>
                </div>
              </div>
              {selectedAgreement.terms && (
                <div>
                  <p className="text-sm font-medium mb-1">Terms & Conditions</p>
                  <p className="text-sm text-muted-foreground">{selectedAgreement.terms}</p>
                </div>
              )}
            </div>
          )}
        </Modal>

        {/* Create Agreement */}
        <Modal open={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Agreement" maxWidth="max-w-2xl">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Building</label>
                <select className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary">
                  <option>ABC Business Center</option>
                  <option>Unity Towers</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Office</label>
                <select className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary">
                  <option>302</option>
                  <option>105</option>
                  <option>201</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Tenant</label>
              <select className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary">
                <option>XYZ Consulting - Xavier Zewde</option>
                <option>Fatuma Design Studio - Fatuma Ali</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Monthly Rent (ETB)</label>
                <input type="number" className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="25000" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Payment Frequency</label>
                <select className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary">
                  <option>Monthly</option>
                  <option>Quarterly</option>
                  <option>Annually</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Due Date</label>
                <input type="number" min={1} max={28} className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary" placeholder="30" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Start Date</label>
                <input type="date" className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">End Date</label>
                <input type="date" className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Terms & Conditions</label>
              <textarea rows={3} className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary resize-none" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowCreateModal(false)} className="flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
                Create Agreement
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  )
}
