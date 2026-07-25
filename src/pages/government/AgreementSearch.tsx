import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { mockAgreements } from '@/lib/mockAgreements'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useState } from 'react'

export function AgreementSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAgreement, setSelectedAgreement] = useState<typeof mockAgreements[0] | null>(null)

  const filtered = mockAgreements.filter(
    (a) =>
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.tenant.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.landlord.businessName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.building.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Agreement Search</h2>
          <p className="text-muted-foreground">Search and monitor rental agreements</p>
        </div>

        <SearchFilter
          placeholder="Search by Agreement ID, Landlord TIN, Tenant TIN, Building..."
          onSearch={setSearchQuery}
        />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Agreement ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Landlord</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Tenant</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Property</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Office</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Monthly Rent</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Period</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((agreement) => (
                <tr
                  key={agreement.id}
                  className="border-b last:border-b-0 hover:bg-gray-50/50 cursor-pointer"
                  onClick={() => setSelectedAgreement(agreement)}
                >
                  <td className="px-6 py-3 font-mono text-xs">{agreement.id}</td>
                  <td className="px-6 py-3">{agreement.landlord.businessName}</td>
                  <td className="px-6 py-3">{agreement.tenant.businessName || `${agreement.tenant.firstName} ${agreement.tenant.lastName}`}</td>
                  <td className="px-6 py-3">{agreement.building.name}</td>
                  <td className="px-6 py-3">{agreement.room.number}</td>
                  <td className="px-6 py-3 font-medium">{formatCurrency(agreement.monthlyRent)}</td>
                  <td className="px-6 py-3 text-muted-foreground text-xs">{formatDate(agreement.startDate)} - {formatDate(agreement.endDate)}</td>
                  <td className="px-6 py-3"><StatusBadge status={agreement.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedAgreement && (
          <div className="rounded-xl border bg-white shadow-sm p-6">
            <h3 className="font-semibold mb-4">Agreement Details: {selectedAgreement.id}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Landlord</p>
                <p className="font-medium">{selectedAgreement.landlord.businessName}</p>
                <p className="text-xs text-muted-foreground">TIN: {selectedAgreement.landlord.tin || 'N/A'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Tenant</p>
                <p className="font-medium">{selectedAgreement.tenant.businessName || `${selectedAgreement.tenant.firstName} ${selectedAgreement.tenant.lastName}`}</p>
                <p className="text-xs text-muted-foreground">TIN: {selectedAgreement.tenant.tin || 'N/A'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Building</p>
                <p className="font-medium">{selectedAgreement.building.name}</p>
                <p className="text-xs text-muted-foreground">{selectedAgreement.building.propertyId}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Monthly Rent</p>
                <p className="font-semibold text-lg">{formatCurrency(selectedAgreement.monthlyRent)}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t">
              <h4 className="font-medium mb-2">Payment History</h4>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>January: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>February: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>March: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>April: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>May: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>June: Paid</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <span>July: Pending</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
