import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useState } from 'react'

export function TransactionMonitor() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = mockPayments.filter((p) => {
    const matchesSearch =
      p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tenant.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tenant.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.landlord.businessName?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !statusFilter || p.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalVerified = mockPayments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0)
  const totalPending = mockPayments.filter((p) => p.status === 'pending').reduce((s, p) => s + p.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Transaction Monitor</h2>
          <p className="text-muted-foreground">Monitor all verified rental transactions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Verified</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(totalVerified)}</p>
            <p className="text-xs text-muted-foreground mt-1">{mockPayments.filter((p) => p.status === 'verified').length} transactions</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Pending Verification</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">{formatCurrency(totalPending)}</p>
            <p className="text-xs text-muted-foreground mt-1">{mockPayments.filter((p) => p.status === 'pending').length} transactions</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Transactions</p>
            <p className="text-2xl font-bold mt-1">{mockPayments.length}</p>
          </div>
        </div>

        <SearchFilter
          placeholder="Search transactions..."
          onSearch={setSearchQuery}
          filters={[
            {
              label: 'Status',
              value: 'status',
              options: [
                { label: 'Verified', value: 'verified' },
                { label: 'Pending', value: 'pending' },
                { label: 'Failed', value: 'failed' },
              ],
            },
          ]}
          onFilterChange={(_name, value) => setStatusFilter(value)}
        />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Agreement</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Tenant</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Landlord</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Property</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Amount</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Method</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((payment) => (
                <tr key={payment.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                  <td className="px-6 py-3 font-mono text-xs">{payment.id}</td>
                  <td className="px-6 py-3 font-mono text-xs">{payment.agreement.id}</td>
                  <td className="px-6 py-3">{payment.tenant.firstName} {payment.tenant.lastName}</td>
                  <td className="px-6 py-3">{payment.landlord.businessName}</td>
                  <td className="px-6 py-3">{payment.property.name} - {payment.room.number}</td>
                  <td className="px-6 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                  <td className="px-6 py-3 text-muted-foreground">{payment.paymentMethod}</td>
                  <td className="px-6 py-3 text-muted-foreground">{formatDate(payment.paymentDate)}</td>
                  <td className="px-6 py-3"><StatusBadge status={payment.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
