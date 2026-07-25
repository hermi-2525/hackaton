import { DashboardLayout } from '@/components/layout'
import { StatCard } from '@/components/shared'
import { formatCurrency } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

const regionData = [
  { region: 'Addis Ababa', properties: 8450, income: 125000000 },
  { region: 'Oromia', properties: 1200, income: 18000000 },
  { region: 'Sidama', properties: 800, income: 12000000 },
  { region: 'Amhara', properties: 650, income: 9750000 },
  { region: 'Tigray', properties: 450, income: 6750000 },
  { region: 'SNNPR', properties: 900, income: 13500000 },
]

const monthlyTaxCollection = [
  { month: 'Jan', collected: 18500000, target: 20000000 },
  { month: 'Feb', collected: 19200000, target: 20000000 },
  { month: 'Mar', collected: 21000000, target: 20000000 },
  { month: 'Apr', collected: 19800000, target: 20000000 },
  { month: 'May', collected: 22500000, target: 20000000 },
  { month: 'Jun', collected: 20100000, target: 20000000 },
  { month: 'Jul', collected: 15000000, target: 20000000 },
]

const complianceData = [
  { name: 'Compliant', value: 10200, color: '#22c55e' },
  { name: 'Pending Review', value: 1500, color: '#f59e0b' },
  { name: 'Non-Compliant', value: 750, color: '#ef4444' },
]

const formatLargeNumber = (n: number) => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`
  return String(n)
}

export function GovernmentDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Government Dashboard</h2>
          <p className="text-muted-foreground">Overview of rental market and tax compliance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Registered Properties" value="12,450" icon="buildings" change="+120 this month" changeType="increase" />
          <StatCard title="Active Agreements" value="34,820" icon="agreements" change="+340 this month" changeType="increase" />
          <StatCard title="Verified Transactions" value="89,200" icon="payments" change="Jan - Jul 2026" />
          <StatCard title="Tax Collected" value="ETB 136.1M" icon="money" change="+5.2% vs target" changeType="increase" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard title="Total Declared Rent" value="ETB 2.1B" icon="trending" change="Annual total" />
          <StatCard title="Outstanding Tax" value="ETB 42.3M" icon="alerts" change="320 landlords" changeType="decrease" />
          <StatCard title="Fraud Alerts" value="23" icon="shield" change="5 high severity" changeType="decrease" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Tax Collection by Month</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyTaxCollection}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={formatLargeNumber} />
                <Tooltip formatter={(value: number) => [formatCurrency(value)]} />
                <Bar dataKey="collected" fill="#22c55e" radius={[4, 4, 0, 0]} name="Collected" />
                <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Compliance Status</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={complianceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {complianceData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {complianceData.map((item) => (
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
          <h3 className="font-semibold mb-4">Regional Statistics</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Region</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Properties</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Declared Income</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Share</th>
                </tr>
              </thead>
              <tbody>
                {regionData.map((r) => (
                  <tr key={r.region} className="border-b last:border-b-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium">{r.region}</td>
                    <td className="px-4 py-3">{r.properties.toLocaleString()}</td>
                    <td className="px-4 py-3">{formatCurrency(r.income)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full bg-gray-100 overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(r.income / 125000000) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground w-8">
                          {((r.income / 185000000) * 100).toFixed(0)}%
                        </span>
                      </div>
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
