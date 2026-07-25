import { DashboardLayout } from '@/components/layout'
import { StatusBadge } from '@/components/shared'
import { mockAgreements } from '@/lib/mockAgreements'
import { formatCurrency, formatDate } from '@/lib/utils'
import { FileText, Download, Building2, User, Calendar, DollarSign } from 'lucide-react'

export function MyAgreement() {
  const agreement = mockAgreements.find((a) => a.status === 'ACTIVE' && a.tenant.id === 'usr-002')

  if (!agreement) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">My Agreement</h2>
          <div className="rounded-xl border bg-white p-12 text-center shadow-sm">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No active agreement found</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">My Agreement</h2>
            <p className="text-muted-foreground">View your rental agreement details</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
            <Download className="h-4 w-4" />
            Download PDF
          </button>
        </div>

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <div className="bg-primary px-6 py-4">
            <div className="flex items-center justify-between text-white">
              <div>
                <h3 className="text-lg font-semibold">Rental Agreement</h3>
                <p className="text-blue-100 text-sm">{agreement.id}</p>
              </div>
              <StatusBadge status={agreement.status} className="bg-white/20 text-white border-white/30" />
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  Parties
                </h4>
                <div className="rounded-lg bg-gray-50 p-4 space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Landlord</p>
                    <p className="font-medium">{agreement.landlord.businessName}</p>
                    <p className="text-sm text-muted-foreground">{agreement.landlord.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Tenant</p>
                    <p className="font-medium">{agreement.tenant.businessName || `${agreement.tenant.firstName} ${agreement.tenant.lastName}`}</p>
                    <p className="text-sm text-muted-foreground">{agreement.tenant.email}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  Property
                </h4>
                <div className="rounded-lg bg-gray-50 p-4 space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Building</p>
                    <p className="font-medium">{agreement.building.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Office</p>
                    <p className="font-medium">Office {agreement.room.number}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Address</p>
                    <p className="font-medium">{agreement.building.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                Payment Terms
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-muted-foreground">Monthly Rent</p>
                  <p className="text-xl font-bold text-primary">{formatCurrency(agreement.monthlyRent)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-muted-foreground">Payment Frequency</p>
                  <p className="font-medium capitalize">{agreement.paymentFrequency}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-muted-foreground">Due Date</p>
                  <p className="font-medium">{agreement.dueDate}th of each month</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Lease Period
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-muted-foreground">Start Date</p>
                  <p className="font-medium">{formatDate(agreement.startDate)}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-muted-foreground">End Date</p>
                  <p className="font-medium">{formatDate(agreement.endDate)}</p>
                </div>
              </div>
            </div>

            {agreement.terms && (
              <div className="space-y-2">
                <h4 className="font-semibold">Terms & Conditions</h4>
                <p className="text-sm text-muted-foreground bg-gray-50 rounded-lg p-4">{agreement.terms}</p>
              </div>
            )}

            <div className="border-t pt-4 text-xs text-muted-foreground">
              <p>Version {agreement.version} | Created: {formatDate(agreement.createdAt)} | Accepted: {agreement.acceptedAt ? formatDate(agreement.acceptedAt) : 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
