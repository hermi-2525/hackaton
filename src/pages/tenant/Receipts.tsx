import { DashboardLayout } from '@/components/layout'
import { mockPayments } from '@/lib/mockPayments'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Receipt, Download, QrCode } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

export function Receipts() {
  const myPayments = mockPayments.filter((p) => p.tenant.id === 'usr-002' && p.status === 'verified')

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Receipts</h2>
          <p className="text-muted-foreground">Download and verify your payment receipts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myPayments.slice().reverse().map((payment) => (
            <div key={payment.id} className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                  <Receipt className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Receipt</p>
                  <p className="font-mono text-xs font-medium">{payment.id}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-semibold">{formatCurrency(payment.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span>{formatDate(payment.paymentDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method</span>
                  <span>{payment.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reference</span>
                  <span className="font-mono text-xs">{payment.transactionRef}</span>
                </div>
              </div>

              <div className="flex items-center justify-center py-3 border-t border-dashed">
                <QRCodeSVG
                  value={`https://rentflow.app/verify/${payment.id}`}
                  size={64}
                  level="M"
                />
              </div>
              <p className="text-center text-xs text-muted-foreground mt-1">Scan to verify</p>

              <div className="flex gap-2 mt-4">
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50">
                  <Download className="h-3.5 w-3.5" />
                  PDF
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50">
                  <QrCode className="h-3.5 w-3.5" />
                  QR Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
