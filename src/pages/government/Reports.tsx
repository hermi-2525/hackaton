import { DashboardLayout } from '@/components/layout'
import { formatCurrency } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Download } from 'lucide-react'

const taxByRegion = [
  { region: 'Addis Ababa', collected: 95000000, outstanding: 25000000 },
  { region: 'Oromia', collected: 12000000, outstanding: 3500000 },
  { region: 'Sidama', collected: 8000000, outstanding: 2000000 },
  { region: 'Amhara', collected: 6500000, outstanding: 1800000 },
  { region: 'Tigray', collected: 4500000, outstanding: 1200000 },
  { region: 'SNNPR', collected: 9000000, outstanding: 2800000 },
]

const unregisteredData = [
  { name: 'Registered', value: 12450, color: '#22c55e' },
  { name: 'Unregistered', value: 3200, color: '#ef4444' },
]

const topLandlords = [
  { name: 'Abebe Trading PLC', income: 258000, tax: 38700, properties: 3 },
  { name: 'Dawit Holdings', income: 180000, tax: 27000, properties: 2 },
  { name: 'Kidist Real Estate', income: 150000, tax: 22500, properties: 2 },
  { name: 'Samuel Properties', income: 120000, tax: 18000, properties: 1 },
  { name: 'Meron Building Corp', income: 95000, tax: 14250, properties: 1 },
]

const formatLargeNumber = (n: number) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`
  return String(n)
}

export function GovernmentReports() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Government Reports</h2>
            <p className="text-muted-foreground">Comprehensive tax and rental market reports</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
              <Download className="h-4 w-4" />
              Export PDF
            </button>
            <button className="flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
              <Download className="h-4 w-4" />
              Export Excel
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Rental Income Declared</p>
            <p className="text-2xl font-bold mt-1">ETB 2.1B</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Tax Collected</p>
            <p className="text-2xl font-bold text-green-600 mt-1">ETB 136.1M</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Outstanding Tax</p>
            <p className="text-2xl font-bold text-red-600 mt-1">ETB 42.3M</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Unregistered Properties</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">3,200</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Tax Collection by Region</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taxByRegion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="region" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={formatLargeNumber} />
                <Tooltip formatter={(value: number) => [formatCurrency(value)]} />
                <Bar dataKey="collected" fill="#22c55e" radius={[4, 4, 0, 0]} name="Collected" />
                <Bar dataKey="outstanding" fill="#ef4444" radius={[4, 4, 0, 0]} name="Outstanding" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Property Registration</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={unregisteredData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {unregisteredData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {unregisteredData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Top Landlords by Income</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">#</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Landlord</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Properties</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Annual Income</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Tax Paid</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Compliance</th>
                </tr>
              </thead>
              <tbody>
                {topLandlords.map((l, i) => (
                  <tr key={l.name} className="border-b last:border-b-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-3 font-medium">{l.name}</td>
                    <td className="px-4 py-3">{l.properties}</td>
                    <td className="px-4 py-3">{formatCurrency(l.income)}</td>
                    <td className="px-4 py-3">{formatCurrency(l.tax)}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                        Compliant
                      </span>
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
