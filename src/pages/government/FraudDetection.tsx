import { DashboardLayout } from '@/components/layout'
import { StatusBadge, SearchFilter } from '@/components/shared'
import { useState } from 'react'
import { AlertTriangle, Eye, CheckCircle, XCircle } from 'lucide-react'

const fraudFlags = [
  {
    id: 'FF-001',
    type: 'payment_mismatch',
    severity: 'high',
    description: 'Payment amount (ETB 100,000) significantly exceeds agreement amount (ETB 25,000/month)',
    relatedEntityId: 'AGR-2026-000001',
    relatedEntityType: 'agreement',
    landlord: 'Abebe Trading PLC',
    tenant: 'XYZ Consulting',
    status: 'flagged',
    createdAt: '2026-07-20',
  },
  {
    id: 'FF-002',
    type: 'multiple_payments',
    severity: 'medium',
    description: 'Two payments recorded for the same rental period (July 2026)',
    relatedEntityId: 'TXN-000011',
    relatedEntityType: 'payment',
    landlord: 'Abebe Trading PLC',
    tenant: 'XYZ Consulting',
    status: 'reviewing',
    createdAt: '2026-07-22',
  },
  {
    id: 'FF-003',
    type: 'frequent_modifications',
    severity: 'low',
    description: 'Agreement modified 3 times in the last 30 days',
    relatedEntityId: 'AGR-2026-000002',
    relatedEntityType: 'agreement',
    landlord: 'Abebe Trading PLC',
    tenant: 'Fatuma Ali',
    status: 'flagged',
    createdAt: '2026-07-18',
  },
  {
    id: 'FF-004',
    type: 'unregistered_property',
    severity: 'high',
    description: 'Property receiving rental payments without government registration',
    relatedEntityId: 'PROP-999999',
    relatedEntityType: 'property',
    landlord: 'Unknown',
    tenant: 'Unknown',
    status: 'flagged',
    createdAt: '2026-07-15',
  },
]

const typeLabels: Record<string, string> = {
  payment_mismatch: 'Payment Mismatch',
  multiple_payments: 'Multiple Payments',
  frequent_modifications: 'Frequent Modifications',
  unregistered_property: 'Unregistered Property',
  no_payment_activity: 'No Payment Activity',
}

export function FraudDetection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState('')

  const filtered = fraudFlags.filter((f) => {
    const matchesSearch =
      f.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.landlord.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSeverity = !severityFilter || f.severity === severityFilter
    return matchesSearch && matchesSeverity
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Fraud Detection</h2>
          <p className="text-muted-foreground">Monitor suspicious activities and flagged transactions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Total Flags</p>
            <p className="text-2xl font-bold text-red-600 mt-1">{fraudFlags.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">High Severity</p>
            <p className="text-2xl font-bold text-red-600 mt-1">{fraudFlags.filter((f) => f.severity === 'high').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Medium Severity</p>
            <p className="text-2xl font-bold text-orange-600 mt-1">{fraudFlags.filter((f) => f.severity === 'medium').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-muted-foreground">Pending Review</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">{fraudFlags.filter((f) => f.status === 'flagged').length}</p>
          </div>
        </div>

        <SearchFilter
          placeholder="Search flags..."
          onSearch={setSearchQuery}
          filters={[
            {
              label: 'Severity',
              value: 'severity',
              options: [
                { label: 'High', value: 'high' },
                { label: 'Medium', value: 'medium' },
                { label: 'Low', value: 'low' },
              ],
            },
          ]}
          onFilterChange={(_name, value) => setSeverityFilter(value)}
        />

        <div className="space-y-4">
          {filtered.map((flag) => (
            <div
              key={flag.id}
              className={`rounded-xl border bg-white p-6 shadow-sm ${
                flag.severity === 'high' ? 'border-l-4 border-l-red-500' :
                flag.severity === 'medium' ? 'border-l-4 border-l-orange-500' :
                'border-l-4 border-l-yellow-500'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    flag.severity === 'high' ? 'bg-red-100' :
                    flag.severity === 'medium' ? 'bg-orange-100' : 'bg-yellow-100'
                  }`}>
                    <AlertTriangle className={`h-5 w-5 ${
                      flag.severity === 'high' ? 'text-red-600' :
                      flag.severity === 'medium' ? 'text-orange-600' : 'text-yellow-600'
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-muted-foreground">{flag.id}</span>
                      <StatusBadge status={flag.severity} />
                      <StatusBadge status={flag.status} />
                    </div>
                    <p className="font-medium text-sm mb-1">{typeLabels[flag.type] || flag.type}</p>
                    <p className="text-sm text-muted-foreground">{flag.description}</p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span>Landlord: {flag.landlord}</span>
                      <span>Tenant: {flag.tenant}</span>
                      <span>Entity: {flag.relatedEntityId}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button className="rounded-lg p-1.5 hover:bg-gray-100" title="View Details">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="rounded-lg p-1.5 hover:bg-green-50 text-green-600" title="Resolve">
                    <CheckCircle className="h-4 w-4" />
                  </button>
                  <button className="rounded-lg p-1.5 hover:bg-red-50 text-red-600" title="Dismiss">
                    <XCircle className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
