import { DashboardLayout } from '@/components/layout'
import { formatCurrency } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Download } from 'lucide-react'

const incomeByBuilding = [
  { name: 'ABC Business Center', income: 258000 },
  { name: 'Unity Towers', income: 0 },
  { name: 'Hawassa Hub', income: 0 },
]

const paymentStatusData = [
  { name: 'On Time', value: 10, color: '#22c55e' },
  { name: 'Late', value: 1, color: '#f59e0b' },
  { name: 'Overdue', value: 0, color: '#ef4444' },
]

const monthlyData = [
  { month: 'Jan', income: 43000, tax: 6450 },
  { month: 'Feb', income: 43000, tax: 6450 },
  { month: 'Mar', income: 43000, tax: 6450 },
  { month: 'Apr', income: 43000, tax: 6450 },
  { month: 'May', income: 43000, tax: 6450 },
  { month: 'Jun', income: 43000, tax: 6450 },
  { month: 'Jul', income: 25000, tax: 3750 },
]

export function Reports() {
  const totalIncome = 258000
  const totalTax = 38700

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Reports</h2>
            <p className="text-muted-foreground">Income and financial overview</p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
            <Download className="h-4 w-4" />
            Export PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Income (YTD)</p>
            <p className="text-2xl font-bold mt-1">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Tax Obligation</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">{formatCurrency(totalTax)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Net Income</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(totalIncome - totalTax)}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Outstanding Rent</p>
            <p className="text-2xl font-bold text-red-600 mt-1">{formatCurrency(0)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Income by Month</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => [formatCurrency(value)]} />
                <Bar dataKey="income" fill="#1e40af" radius={[4, 4, 0, 0]} name="Income" />
                <Bar dataKey="tax" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Tax" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Payment Status</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={paymentStatusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {paymentStatusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {paymentStatusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value} payments</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Income by Building</h3>
          <div className="space-y-3">
            {incomeByBuilding.map((b) => (
              <div key={b.name} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <span className="font-medium">{b.name}</span>
                <span className="font-semibold">{formatCurrency(b.income)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
