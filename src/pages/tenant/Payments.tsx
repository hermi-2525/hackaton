import { DashboardLayout } from '@/components/layout'
import { StatusBadge } from '@/components/shared'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { CreditCard, Receipt } from 'lucide-react'
import { useState } from 'react'

export function TenantPayments() {
  const myPayments = mockPayments.filter((p) => p.tenant.id === 'usr-002')
  const [showPayModal, setShowPayModal] = useState(false)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">My Payments</h2>
            <p className="text-muted-foreground">View and manage your rent payments</p>
          </div>
          <button
            onClick={() => setShowPayModal(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <CreditCard className="h-4 w-4" />
            Pay Rent
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Paid</p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {formatCurrency(myPayments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0))}
            </p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">This Month</p>
            <p className="text-2xl font-bold mt-1">ETB 25,000</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Next Due</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">Aug 30</p>
          </div>
        </div>

        <div className="rounded-xl border bg-white shadow-sm">
          <div className="px-6 py-4 border-b">
            <h3 className="font-semibold">Payment History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50/50">
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Amount</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Method</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Reference</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {myPayments.slice().reverse().map((payment) => (
                  <tr key={payment.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                    <td className="px-6 py-3 font-mono text-xs">{payment.id}</td>
                    <td className="px-6 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                    <td className="px-6 py-3 text-muted-foreground">{payment.paymentMethod}</td>
                    <td className="px-6 py-3 font-mono text-xs text-muted-foreground">{payment.transactionRef}</td>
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

        {showPayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowPayModal(false)} />
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
              <h3 className="text-lg font-semibold mb-4">Pay Rent</h3>
              <div className="space-y-4">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-muted-foreground">Amount Due</p>
                  <p className="text-2xl font-bold">{formatCurrency(25000)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Payment Method</label>
                  <select className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary">
                    <option>Bank Transfer</option>
                    <option>Mobile Money</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Transaction Reference</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                    placeholder="Enter transaction reference"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowPayModal(false)} className="flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
                    Cancel
                  </button>
                  <button className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
                    Confirm Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
