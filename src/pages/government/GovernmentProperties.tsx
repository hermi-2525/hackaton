import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { mockBuildings } from '@/lib/mockBuildings'
import { mockAgreements } from '@/lib/mockAgreements'
import { mockPayments } from '@/lib/mockPayments'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, CheckCircle, XCircle, Ban, Eye, Users, DollarSign } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export function GovernmentProperties() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const navigate = useNavigate()

  const filtered = mockBuildings.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.propertyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.owner.businessName?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !statusFilter || b.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Calculate stats per building
  const getBuildingStats = (buildingId: string) => {
    const agreements = mockAgreements.filter((a) => a.building.id === buildingId)
    const payments = mockPayments.filter((p) => p.property.id === buildingId && p.status === 'verified')
    const totalIncome = payments.reduce((s, p) => s + p.amount, 0)
    return { agreements: agreements.length, payments: payments.length, totalIncome }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Registered Properties</h2>
          <p className="text-muted-foreground">Click a building to view details, agreements, transactions, and taxes</p>
        </div>

        <SearchFilter
          placeholder="Search by property ID, name, or owner..."
          onSearch={setSearchQuery}
          filters={[
            {
              label: 'Status',
              value: 'status',
              options: [
                { label: 'Pending Verification', value: 'PENDING_VERIFICATION' },
                { label: 'Verified', value: 'VERIFIED' },
                { label: 'Rejected', value: 'REJECTED' },
                { label: 'Suspended', value: 'SUSPENDED' },
              ],
            },
          ]}
          onFilterChange={(_name, value) => setStatusFilter(value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((building) => {
            const stats = getBuildingStats(building.id)
            return (
              <div
                key={building.id}
                className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                onClick={() => navigate(`/government/properties/${building.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 group-hover:bg-blue-200 transition-colors">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <StatusBadge status={building.status} />
                </div>

                <h3 className="font-semibold text-lg mb-1">{building.name}</h3>
                <p className="text-sm text-muted-foreground mb-1">{building.propertyId}</p>
                <p className="text-sm text-muted-foreground mb-4">{building.address}, {building.city}</p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <Users className="h-3 w-3" />
                      <span className="text-xs">Agreements</span>
                    </div>
                    <p className="font-semibold">{stats.agreements}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <DollarSign className="h-3 w-3" />
                      <span className="text-xs">Payments</span>
                    </div>
                    <p className="font-semibold">{stats.payments}</p>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                      <span className="text-xs">Income</span>
                    </div>
                    <p className="font-semibold text-sm">{formatCurrency(stats.totalIncome)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="text-sm font-medium">{building.owner.businessName}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-sm font-medium group-hover:underline">
                    <Eye className="h-4 w-4" />
                    View Details
                  </div>
                </div>

                {building.status === 'PENDING_VERIFICATION' && (
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <button
                      onClick={(e) => { e.stopPropagation(); /* verify */ }}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      Verify
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); /* reject */ }}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  </div>
                )}
                {building.status === 'VERIFIED' && (
                  <div className="mt-4 pt-4 border-t">
                    <button
                      onClick={(e) => { e.stopPropagation(); /* suspend */ }}
                      className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-orange-300 px-3 py-2 text-xs font-medium text-orange-600 hover:bg-orange-50"
                    >
                      <Ban className="h-3.5 w-3.5" />
                      Suspend Property
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
