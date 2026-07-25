import { DashboardLayout } from '@/components/layout'
import { SearchFilter } from '@/components/shared'
import { useState } from 'react'
import { History } from 'lucide-react'

const auditLogs = [
  { id: 'AL-001', userName: 'Abebe Kebede', action: 'Created building', entity: 'Building', entityId: 'PROP-000123', oldValue: '', newValue: '', createdAt: '2025-02-01' },
  { id: 'AL-002', userName: 'Tigist Alemayehu', action: 'Verified property', entity: 'Building', entityId: 'PROP-000123', oldValue: 'PENDING', newValue: 'VERIFIED', createdAt: '2025-02-05' },
  { id: 'AL-003', userName: 'Abebe Kebede', action: 'Created agreement', entity: 'Agreement', entityId: 'AGR-2026-000001', oldValue: '', newValue: '', createdAt: '2025-12-15' },
  { id: 'AL-004', userName: 'Xavier Zewde', action: 'Accepted agreement', entity: 'Agreement', entityId: 'AGR-2026-000001', oldValue: 'PENDING', newValue: 'ACTIVE', createdAt: '2025-12-20' },
  { id: 'AL-005', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000001', oldValue: 'pending', newValue: 'verified', createdAt: '2026-01-28' },
  { id: 'AL-006', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000002', oldValue: 'pending', newValue: 'verified', createdAt: '2026-02-27' },
  { id: 'AL-007', userName: 'Abebe Kebede', action: 'Created building', entity: 'Building', entityId: 'PROP-000456', oldValue: '', newValue: '', createdAt: '2025-06-15' },
  { id: 'AL-008', userName: 'Tigist Alemayehu', action: 'Created tax rule', entity: 'TaxRule', entityId: 'TR-001', oldValue: '', newValue: '15%', createdAt: '2025-12-01' },
  { id: 'AL-009', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000003', oldValue: 'pending', newValue: 'verified', createdAt: '2026-03-29' },
  { id: 'AL-010', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000004', oldValue: 'pending', newValue: 'verified', createdAt: '2026-04-28' },
  { id: 'AL-011', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000005', oldValue: 'pending', newValue: 'verified', createdAt: '2026-05-30' },
  { id: 'AL-012', userName: 'Xavier Zewde', action: 'Made payment', entity: 'Payment', entityId: 'TXN-000006', oldValue: 'pending', newValue: 'verified', createdAt: '2026-06-29' },
]

export function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.entityId.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Audit Logs</h2>
          <p className="text-muted-foreground">Immutable record of all system actions</p>
        </div>

        <SearchFilter placeholder="Search audit logs..." onSearch={setSearchQuery} />

        <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/50">
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">User</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Action</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Entity</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Entity ID</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Change</th>
                <th className="px-6 py-3 text-left font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b last:border-b-0 hover:bg-gray-50/50">
                  <td className="px-6 py-3 font-mono text-xs">{log.id}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <History className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{log.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">{log.action}</td>
                  <td className="px-6 py-3">{log.entity}</td>
                  <td className="px-6 py-3 font-mono text-xs">{log.entityId}</td>
                  <td className="px-6 py-3">
                    {log.oldValue && log.newValue ? (
                      <span className="text-xs">
                        <span className="text-red-500">{log.oldValue}</span>
                        {' -> '}
                        <span className="text-green-500">{log.newValue}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{log.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
