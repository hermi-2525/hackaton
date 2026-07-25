import { cn } from '@/lib/utils'
import {
  Building2,
  FileText,
  CreditCard,
  AlertTriangle,
  Users,
  Home,
  Receipt,
  BarChart3,
  Settings,
  Bell,
  Search,
  Shield,
  Landmark,
  DollarSign,
  TrendingUp,
} from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'increase' | 'decrease' | 'neutral'
  icon: string
  className?: string
}

const iconMap: Record<string, React.ReactNode> = {
  buildings: <Building2 className="h-5 w-5" />,
  agreements: <FileText className="h-5 w-5" />,
  payments: <CreditCard className="h-5 w-5" />,
  alerts: <AlertTriangle className="h-5 w-5" />,
  tenants: <Users className="h-5 w-5" />,
  properties: <Home className="h-5 w-5" />,
  receipts: <Receipt className="h-5 w-5" />,
  reports: <BarChart3 className="h-5 w-5" />,
  settings: <Settings className="h-5 w-5" />,
  notifications: <Bell className="h-5 w-5" />,
  search: <Search className="h-5 w-5" />,
  shield: <Shield className="h-5 w-5" />,
  government: <Landmark className="h-5 w-5" />,
  money: <DollarSign className="h-5 w-5" />,
  trending: <TrendingUp className="h-5 w-5" />,
}

const iconBg: Record<string, string> = {
  buildings: 'bg-blue-100 text-blue-600',
  agreements: 'bg-indigo-100 text-indigo-600',
  payments: 'bg-green-100 text-green-600',
  alerts: 'bg-red-100 text-red-600',
  tenants: 'bg-purple-100 text-purple-600',
  properties: 'bg-orange-100 text-orange-600',
  receipts: 'bg-teal-100 text-teal-600',
  reports: 'bg-cyan-100 text-cyan-600',
  money: 'bg-emerald-100 text-emerald-600',
  trending: 'bg-blue-100 text-blue-600',
  government: 'bg-indigo-100 text-indigo-600',
  shield: 'bg-red-100 text-red-600',
}

export function StatCard({ title, value, change, changeType = 'neutral', icon, className }: StatCardProps) {
  return (
    <div className={cn('rounded-xl border bg-white p-6 shadow-sm', className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {change && (
            <p
              className={cn(
                'text-xs mt-1 font-medium',
                changeType === 'increase' && 'text-green-600',
                changeType === 'decrease' && 'text-red-600',
                changeType === 'neutral' && 'text-muted-foreground'
              )}
            >
              {change}
            </p>
          )}
        </div>
        <div className={cn('rounded-lg p-3', iconBg[icon] || 'bg-gray-100 text-gray-600')}>
          {iconMap[icon] || <Building2 className="h-5 w-5" />}
        </div>
      </div>
    </div>
  )
}
