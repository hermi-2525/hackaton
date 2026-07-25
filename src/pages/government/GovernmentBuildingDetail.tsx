import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout'
import { StatusBadge } from '@/components/shared'
import { mockBuildings } from '@/lib/mockBuildings'
import { mockAgreements } from '@/lib/mockAgreements'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  Building2,
  ArrowLeft,
  Users,
  MapPin,
  LayoutGrid,
  FileCheck,
  DollarSign,
  Receipt,
  Calendar,
  CreditCard,
  Hash,
  ClipboardList,
  Search,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { QRCodeSVG } from 'qrcode.react'

const TAX_RATE = 0.15

type Tab = 'overview' | 'agreements' | 'transactions' | 'tax' | 'audit'

const auditLogs = [
  { id: 'AL-001', user: 'Abebe Kebede', action: 'Created building', entity: 'Building', entityId: 'PROP-000123', change: '', date: '2025-02-01' },
  { id: 'AL-002', user: 'Tigist Alemayehu', action: 'Verified property', entity: 'Building', entityId: 'PROP-000123', change: 'PENDING -> VERIFIED', date: '2025-02-05' },
  { id: 'AL-003', user: 'Abebe Kebede', action: 'Created agreement', entity: 'Agreement', entityId: 'AGR-2026-000001', change: '', date: '2025-12-15' },
  { id: 'AL-004', user: 'Xavier Zewde', action: 'Accepted agreement', entity: 'Agreement', entityId: 'AGR-2026-000001', change: 'PENDING -> ACTIVE', date: '2025-12-20' },
  { id: 'AL-005', user: 'Xavier Zewde', action: 'Payment received', entity: 'Payment', entityId: 'TXN-000001', change: 'ETB 25,000', date: '2026-01-28' },
  { id: 'AL-006', user: 'Fatuma Ali', action: 'Accepted agreement', entity: 'Agreement', entityId: 'AGR-2026-000002', change: 'PENDING -> ACTIVE', date: '2026-02-15' },
  { id: 'AL-007', user: 'Fatuma Ali', action: 'Payment received', entity: 'Payment', entityId: 'TXN-000007', change: 'ETB 18,000', date: '2026-03-14' },
  { id: 'AL-008', user: 'Dawit Haile', action: 'Accepted agreement', entity: 'Agreement', entityId: 'AGR-2026-000003', change: 'PENDING -> ACTIVE', date: '2026-01-25' },
  { id: 'AL-009', user: 'Dawit Haile', action: 'Payment received', entity: 'Payment', entityId: 'TXN-000012', change: 'ETB 30,000', date: '2026-02-08' },
] as const

export function GovernmentBuildingDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  const building = mockBuildings.find((b) => b.id === id)
  const buildingAgreements = mockAgreements.filter((a) => a.building.id === id)
  const buildingPayments = mockPayments.filter((p) => p.property.id === id)

  if (!building) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <Building2 className="h-16 w-16 text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Building not found</h2>
          <p className="text-gray-500 mt-1">The building you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </DashboardLayout>
    )
  }

  const totalIncome = buildingPayments
    .filter((p) => p.status === 'verified')
    .reduce((sum, p) => sum + p.amount, 0)
  const taxObligation = totalIncome * TAX_RATE
  const verifiedPayments = buildingPayments.filter((p) => p.status === 'verified')

  const monthlyIncomeData = verifiedPayments.reduce<Record<string, { income: number; tax: number }>>((acc, p) => {
    const month = new Date(p.paymentDate).toLocaleString('en-US', { month: 'short', year: 'numeric' })
    if (!acc[month]) {
      acc[month] = { income: 0, tax: 0 }
    }
    acc[month].income += p.amount
    acc[month].tax += p.amount * TAX_RATE
    return acc
  }, {})

  const chartData = Object.entries(monthlyIncomeData).map(([month, data]) => ({
    month,
    income: data.income,
    tax: data.tax,
  }))

  const officeData = buildingAgreements.map((agr) => ({
    office: agr.room.number,
    income: verifiedPayments
      .filter((p) => p.agreement.id === agr.id)
      .reduce((sum, p) => sum + p.amount, 0),
  }))

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Overview', icon: <LayoutGrid className="h-4 w-4" /> },
    { key: 'agreements', label: 'Agreements', icon: <FileCheck className="h-4 w-4" /> },
    { key: 'transactions', label: 'Transactions', icon: <DollarSign className="h-4 w-4" /> },
    { key: 'tax', label: 'Tax', icon: <Receipt className="h-4 w-4" /> },
    { key: 'audit', label: 'Audit', icon: <ClipboardList className="h-4 w-4" /> },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <Building2 className="h-6 w-6 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">{building.name}</h1>
              <StatusBadge status={building.status} />
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {building.address}, {building.city}, {building.region}
            </p>
          </div>
          <QRCodeSVG
            value={`building:${building.id}`}
            size={64}
            level="M"
            className="rounded"
          />
        </div>

        <div className="flex gap-1 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Owner</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {building.owner.firstName} {building.owner.lastName}
                    </p>
                    <p className="text-xs text-gray-400">TIN: {building.owner.tin}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <MapPin className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-semibold text-gray-900">{building.city}</p>
                    <p className="text-xs text-gray-400">{building.region}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <LayoutGrid className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Units</p>
                    <p className="text-sm font-semibold text-gray-900">{building.numberOfUnits}</p>
                    <p className="text-xs text-gray-400">{building.numberOfFloors} floors</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <FileCheck className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Active Agreements</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {buildingAgreements.filter((a) => a.status === 'ACTIVE').length}
                    </p>
                    <p className="text-xs text-gray-400">of {buildingAgreements.length} total</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-xl border border-green-200 p-4">
                <p className="text-xs text-green-600 font-medium">Total Income</p>
                <p className="text-xl font-bold text-green-700 mt-1">{formatCurrency(totalIncome)}</p>
              </div>
              <div className="bg-orange-50 rounded-xl border border-orange-200 p-4">
                <p className="text-xs text-orange-600 font-medium">Tax Obligation (15%)</p>
                <p className="text-xl font-bold text-orange-700 mt-1">{formatCurrency(taxObligation)}</p>
              </div>
              <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
                <p className="text-xs text-blue-600 font-medium">Transactions</p>
                <p className="text-xl font-bold text-blue-700 mt-1">{buildingPayments.length}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Offices & Rooms</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Office</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Floor</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Agreement ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Rent</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {buildingAgreements.map((agr) => (
                      <tr key={agr.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{agr.room.number}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">Floor {agr.room.floorId.split('-').pop()}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {agr.tenant.firstName} {agr.tenant.lastName}
                        </td>
                        <td className="px-6 py-4 text-sm font-mono text-gray-600">{agr.id}</td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(agr.monthlyRent)}</td>
                        <td className="px-6 py-4"><StatusBadge status={agr.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  {building.numberOfUnits - buildingAgreements.length} unoccupied office(s)
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'agreements' && (
          <div className="space-y-4">
            {buildingAgreements.map((agr) => (
              <div key={agr.id} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">Agreement {agr.id}</h3>
                      <StatusBadge status={agr.status} />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Version {agr.version}</p>
                  </div>
                  <QRCodeSVG
                    value={`agreement:${agr.id}`}
                    size={48}
                    level="M"
                    className="rounded"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-gray-500">Office Number</p>
                    <p className="text-sm font-medium text-gray-900">{agr.room.number}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Area</p>
                    <p className="text-sm font-medium text-gray-900">{agr.room.area} m²</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Landlord</p>
                    <p className="text-sm font-medium text-gray-900">
                      {agr.landlord.firstName} {agr.landlord.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Tenant</p>
                    <p className="text-sm font-medium text-gray-900">
                      {agr.tenant.firstName} {agr.tenant.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Period</p>
                    <p className="text-sm font-medium text-gray-900">
                      {formatDate(agr.startDate)} - {formatDate(agr.endDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Due Date</p>
                    <p className="text-sm font-medium text-gray-900">Every {agr.dueDate}{ordinalSuffix(agr.dueDate)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Monthly Rent</p>
                    <p className="text-sm font-bold text-gray-900">{formatCurrency(agr.monthlyRent)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transaction ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Office</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Method</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {buildingPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-mono text-gray-900">{payment.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{payment.room.number}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {payment.tenant.firstName} {payment.tenant.lastName}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(payment.amount)}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{payment.paymentMethod}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{formatDate(payment.paymentDate)}</td>
                      <td className="px-6 py-4"><StatusBadge status={payment.status} /></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-50">
                    <td colSpan={3} className="px-6 py-3 text-sm font-semibold text-gray-900">Total Verified Income</td>
                    <td className="px-6 py-3 text-sm font-bold text-green-700">{formatCurrency(totalIncome)}</td>
                    <td colSpan={3}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'tax' && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-blue-600" />
                <h3 className="text-sm font-semibold text-blue-900">Applied Tax Rule: Commercial Rental Tax</h3>
              </div>
              <p className="text-xs text-blue-700 mt-1">Rate: 15% | Effective from: January 1, 2026</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Income Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Total Payments</span>
                    <span className="text-sm font-semibold text-gray-900">{verifiedPayments.length}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Total Income</span>
                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(totalIncome)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm text-gray-600">Tax Rate</span>
                    <span className="text-sm font-semibold text-gray-900">15%</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-600">Tax Obligation</span>
                    <span className="text-sm font-bold text-orange-700">{formatCurrency(taxObligation)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Breakdown</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(value: number) => formatCurrency(value)} />
                      <Bar dataKey="income" fill="#22c55e" name="Income" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="tax" fill="#f97316" name="Tax" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Tax Per Office</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Office</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Income</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tax (15%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {officeData.map((row) => (
                      <tr key={row.office} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">Room {row.office}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{formatCurrency(row.income)}</td>
                        <td className="px-6 py-4 text-sm font-medium text-orange-700">{formatCurrency(row.income * TAX_RATE)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Audit Trail</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Entity</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Change</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {auditLogs
                    .filter((log) => log.entityId === building.propertyId)
                    .map((log) => (
                      <tr key={log.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-mono text-gray-900">{log.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{log.user}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{log.action}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{log.entity}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{log.change}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{formatDate(log.date)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function ordinalSuffix(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return s[(v - 20) % 10] || s[v] || s[0]
}
