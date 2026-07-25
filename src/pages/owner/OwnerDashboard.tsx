import { DashboardLayout } from '@/components/layout'
import { StatCard, StatusBadge } from '@/components/shared'
import { useAuthStore } from '@/store/authStore'
import { mockBuildings } from '@/lib/mockBuildings'
import { mockAgreements } from '@/lib/mockAgreements'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const monthlyIncome = [
  { month: 'Jan', income: 43000 },
  { month: 'Feb', income: 43000 },
  { month: 'Mar', income: 43000 },
  { month: 'Apr', income: 43000 },
  { month: 'May', income: 43000 },
  { month: 'Jun', income: 43000 },
  { month: 'Jul', income: 25000 },
]

const occupancyData = [
  { name: 'Occupied', value: 2, color: '#22c55e' },
  { name: 'Available', value: 18, color: '#e2e8f0' },
]

export function OwnerDashboard() {
  const { user } = useAuthStore()
  const verifiedBuildings = mockBuildings.filter((b) => b.status === 'VERIFIED')
  const activeAgreements = mockAgreements.filter((a) => a.status === 'ACTIVE')
  const totalIncome = mockPayments.filter((p) => p.status === 'verified').reduce((sum, p) => sum + p.amount, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Owner Dashboard</h2>
          <p className="text-muted-foreground">Overview of your properties and income</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Buildings" value={verifiedBuildings.length} icon="buildings" change={`${mockBuildings.length} total registered`} />
          <StatCard title="Active Agreements" value={activeAgreements.length} icon="agreements" change="2 tenants" />
          <StatCard title="Total Income" value={formatCurrency(totalIncome)} icon="money" change="Jan - Jul 2026" changeType="increase" />
          <StatCard title="Occupancy Rate" value="10%" icon="properties" change="2 of 20 units" changeType="decrease" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Monthly Income</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyIncome}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(value: number) => [formatCurrency(value), 'Income']} />
                <Area type="monotone" dataKey="income" stroke="#1e40af" fill="#1e40af" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Occupancy</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={occupancyData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {occupancyData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {occupancyData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white shadow-sm">
          <div className="px-6 py-4 border-b">
            <h3 className="font-semibold">Recent Payments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50/50">
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Transaction ID</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Tenant</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Property</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Amount</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-6 py-3 text-left font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockPayments.slice(-5).reverse().map((payment) => (
                  <tr key={payment.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                    <td className="px-6 py-3 font-mono text-xs">{payment.id}</td>
                    <td className="px-6 py-3">{payment.tenant.firstName} {payment.tenant.lastName}</td>
                    <td className="px-6 py-3">{payment.property.name} - {payment.room.number}</td>
                    <td className="px-6 py-3 font-medium">{formatCurrency(payment.amount)}</td>
                    <td className="px-6 py-3 text-muted-foreground">{formatDate(payment.paymentDate)}</td>
                    <td className="px-6 py-3"><StatusBadge status={payment.status} /></td>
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
