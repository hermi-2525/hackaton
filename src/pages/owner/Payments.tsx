import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Receipt, Download } from 'lucide-react'
import { useState } from 'react'

export function Payments() {
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = mockPayments.filter(
    (p) =>
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tenant.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tenant.lastName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalCollected = mockPayments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0)
  const pendingPayments = mockPayments.filter((p) => p.status === 'pending')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Payments</h2>
          <p className="text-muted-foreground">Track all rent payments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Collected</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(totalCollected)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Pending Payments</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">{pendingPayments.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-bold mt-1">{mockPayments.length}</p>
          </div>
        </div>

        <SearchFilter placeholder="Search payments..." onSearch={setSearchQuery} />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Tenant</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Property</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Amount</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Method</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((payment) => (
                <tr key={payment.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                  <td className="px-6 py-3 font-mono text-xs">{payment.id}</td>
                  <td className="px-6 py-3">{payment.tenant.firstName} {payment.tenant.lastName}</td>
                  <td className="px-6 py-3">{payment.property.name} - {payment.room.number}</td>
                  <td className="px-6 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                  <td className="px-6 py-3 text-muted-foreground">{payment.paymentMethod}</td>
                  <td className="px-6 py-3 text-muted-foreground">{formatDate(payment.paymentDate)}</td>
                  <td className="px-6 py-3"><StatusBadge status={payment.status} /></td>
                  <td className="px-6 py-3">
                    <div className="flex gap-1">
                      <button className="rounded-lg p-1.5 hover:bg-gray-100" title="View Receipt">
                        <Receipt className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 hover:bg-gray-100" title="Download">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
