import { DashboardLayout } from '@/components/layout'
import { StatusBadge, Modal } from '@/components/shared'
import { useState } from 'react'
import { Plus, Edit, DollarSign } from 'lucide-react'
import { formatDate } from '@/lib/utils'

const initialRules = [
  {
    id: 'TR-001',
    name: 'Commercial Rental Tax',
    taxRate: 15,
    propertyType: 'Commercial',
    incomeCategory: 'Rental Income',
    effectiveFrom: '2026-01-01',
    status: 'active' as const,
    conditions: 'Applicable to all commercial rental properties',
    createdBy: 'Gov Admin',
    createdAt: '2025-12-01',
  },
  {
    id: 'TR-002',
    name: 'Residential Rental Tax',
    taxRate: 10,
    propertyType: 'Residential',
    incomeCategory: 'Rental Income',
    effectiveFrom: '2026-01-01',
    status: 'active' as const,
    conditions: 'Applicable to residential rental properties',
    createdBy: 'Gov Admin',
    createdAt: '2025-12-01',
  },
  {
    id: 'TR-003',
    name: 'Short-term Rental Tax',
    taxRate: 20,
    propertyType: 'Short-term',
    incomeCategory: 'Rental Income',
    effectiveFrom: '2026-06-01',
    status: 'active' as const,
    conditions: 'Applicable to rental agreements less than 6 months',
    createdBy: 'Gov Admin',
    createdAt: '2026-05-15',
  },
]

export function TaxRules() {
  const [rules, setRules] = useState(initialRules)
  const [showAddModal, setShowAddModal] = useState(false)
  const [newRule, setNewRule] = useState({
    name: '',
    taxRate: 15,
    propertyType: 'Commercial',
    incomeCategory: 'Rental Income',
    effectiveFrom: '',
    conditions: '',
  })

  const handleAdd = () => {
    const rule = {
      id: 'TR-' + String(rules.length + 1).padStart(3, '0'),
      ...newRule,
      status: 'active' as const,
      createdBy: 'Gov Admin',
      createdAt: new Date().toISOString(),
    }
    setRules([...rules, rule])
    setShowAddModal(false)
    setNewRule({ name: '', taxRate: 15, propertyType: 'Commercial', incomeCategory: 'Rental Income', effectiveFrom: '', conditions: '' })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Tax Rules</h2>
            <p className="text-muted-foreground">Configure tax rates and rules for rental income</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Add Tax Rule
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rules.map((rule) => (
            <div key={rule.id} className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                  <DollarSign className="h-5 w-5 text-indigo-600" />
                </div>
                <StatusBadge status={rule.status} />
              </div>
              <h3 className="font-semibold text-lg mb-1">{rule.name}</h3>
              <p className="text-3xl font-bold text-primary mb-3">{rule.taxRate}%</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Property Type</span>
                  <span className="font-medium">{rule.propertyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium">{rule.incomeCategory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Effective From</span>
                  <span className="font-medium">{formatDate(rule.effectiveFrom)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rule ID</span>
                  <span className="font-mono text-xs">{rule.id}</span>
                </div>
              </div>
              {rule.conditions && (
                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t">{rule.conditions}</p>
              )}
              <button className="w-full mt-4 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50">
                <Edit className="h-3.5 w-3.5" />
                Edit Rule
              </button>
            </div>
          ))}
        </div>

        <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add Tax Rule">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Rule Name</label>
              <input
                type="text"
                value={newRule.name}
                onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                placeholder="e.g., Commercial Rental Tax"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Tax Rate (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={newRule.taxRate}
                  onChange={(e) => setNewRule({ ...newRule, taxRate: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Effective From</label>
                <input
                  type="date"
                  value={newRule.effectiveFrom}
                  onChange={(e) => setNewRule({ ...newRule, effectiveFrom: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Property Type</label>
                <select
                  value={newRule.propertyType}
                  onChange={(e) => setNewRule({ ...newRule, propertyType: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                >
                  <option>Commercial</option>
                  <option>Residential</option>
                  <option>Short-term</option>
                  <option>All</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Income Category</label>
                <select
                  value={newRule.incomeCategory}
                  onChange={(e) => setNewRule({ ...newRule, incomeCategory: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary"
                >
                  <option>Rental Income</option>
                  <option>Service Income</option>
                  <option>Mixed Income</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Conditions</label>
              <textarea
                rows={2}
                value={newRule.conditions}
                onChange={(e) => setNewRule({ ...newRule, conditions: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary resize-none"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setShowAddModal(false)} className="flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button onClick={handleAdd} className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
                Add Rule
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  )
}
