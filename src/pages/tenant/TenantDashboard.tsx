import { DashboardLayout } from '@/components/layout'
import { StatCard, StatusBadge } from '@/components/shared'
import { mockAgreements } from '@/lib/mockAgreements'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { FileText, CreditCard, Receipt, Calendar } from 'lucide-react'

export function TenantDashboard() {
  const activeAgreement = mockAgreements.find((a) => a.status === 'ACTIVE' && a.tenant.id === 'usr-002')
  const myPayments = mockPayments.filter((p) => p.tenant.id === 'usr-002')
  const totalPaid = myPayments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Tenant Dashboard</h2>
          <p className="text-muted-foreground">Your rental overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Active Agreement" value={activeAgreement ? activeAgreement.room.number : 'None'} icon="agreements" change={activeAgreement?.building.name} />
          <StatCard title="Monthly Rent" value={activeAgreement ? formatCurrency(activeAgreement.monthlyRent) : '-'} icon="money" />
          <StatCard title="Total Paid" value={formatCurrency(totalPaid)} icon="payments" change="Jan - Jul 2026" changeType="increase" />
          <StatCard title="Next Due Date" value="Jul 30" icon="calendar" change="Due in 5 days" />
        </div>

        {activeAgreement && (
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Current Agreement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Agreement ID</p>
                <p className="font-mono font-medium">{activeAgreement.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Building</p>
                <p className="font-medium">{activeAgreement.building.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Office</p>
                <p className="font-medium">{activeAgreement.room.number}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <StatusBadge status={activeAgreement.status} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Landlord</p>
                <p className="font-medium">{activeAgreement.landlord.businessName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Rent</p>
                <p className="font-semibold text-lg">{formatCurrency(activeAgreement.monthlyRent)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Lease Period</p>
                <p className="font-medium">{formatDate(activeAgreement.startDate)} - {formatDate(activeAgreement.endDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Frequency</p>
                <p className="font-medium capitalize">{activeAgreement.paymentFrequency}</p>
              </div>
            </div>
          </div>
        )}

        <div className="rounded-xl border bg-white shadow-sm">
          <div className="px-6 py-4 border-b">
            <h3 className="font-semibold flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Recent Payments
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50/50">
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Amount</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Method</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {myPayments.slice().reverse().slice(0, 5).map((payment) => (
                  <tr key={payment.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                    <td className="px-6 py-3 font-mono text-xs">{payment.id}</td>
                    <td className="px-6 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                    <td className="px-6 py-3 text-muted-foreground">{payment.paymentMethod}</td>
                    <td className="px-6 py-3 text-muted-foreground">{formatDate(payment.paymentDate)}</td>
                    <td className="px-6 py-3"><StatusBadge status={payment.status} /></td>
                    <td className="px-6 py-3">
                      <button className="text-primary hover:underline text-xs font-medium flex items-center gap-1">
                        <Receipt className="h-3.5 w-3.5" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
