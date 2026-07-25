import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useState } from 'react'

const obligations = [
  { id: 'TO-001', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Jul 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-08-15' },
  { id: 'TO-002', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Jun 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-07-15' },
  { id: 'TO-003', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'May 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-06-15' },
  { id: 'TO-004', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Apr 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-05-15' },
  { id: 'TO-005', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Mar 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-04-15' },
  { id: 'TO-006', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Feb 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-03-15' },
  { id: 'TO-007', landlord: 'Abebe Trading PLC', tin: 'TIN-001234567', period: 'Jan 2026', totalIncome: 43000, taxRate: 15, taxAmount: 6450, taxPaid: 6450, status: 'paid', dueDate: '2026-02-15' },
]

export function TaxObligations() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = obligations.filter((o) => {
    const matchesSearch =
      o.landlord.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.tin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.period.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !statusFilter || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalTaxDue = obligations.reduce((s, o) => s + o.taxAmount, 0)
  const totalTaxPaid = obligations.filter((o) => o.status === 'paid').reduce((s, o) => s + o.taxPaid, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Tax Obligations</h2>
          <p className="text-muted-foreground">Track tax obligations and payments from landlords</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Tax Due (All Landlords)</p>
            <p className="text-2xl font-bold mt-1">{formatCurrency(totalTaxDue)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Tax Collected</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(totalTaxPaid)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Outstanding</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">{formatCurrency(totalTaxDue - totalTaxPaid)}</p>
          </div>
        </div>

        <SearchFilter
          placeholder="Search by landlord or TIN..."
          onSearch={setSearchQuery}
          filters={[
            {
              label: 'Status',
              value: 'status',
              options: [
                { label: 'Paid', value: 'paid' },
                { label: 'Pending', value: 'pending' },
                { label: 'Overdue', value: 'overdue' },
              ],
            },
          ]}
          onFilterChange={(_name, value) => setStatusFilter(value)}
        />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">ID</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Landlord</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">TIN</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Period</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Income</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Rate</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tax Amount</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Paid</th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-4 py-3 font-medium">{o.landlord}</td>
                  <td className="px-4 py-3 font-mono text-xs">{o.tin}</td>
                  <td className="px-4 py-3">{o.period}</td>
                  <td className="px-4 py-3">{formatCurrency(o.totalIncome)}</td>
                  <td className="px-4 py-3">{o.taxRate}%</td>
                  <td className="px-4 py-3 font-medium">{formatCurrency(o.taxAmount)}</td>
                  <td className="px-4 py-3">{formatCurrency(o.taxPaid)}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
