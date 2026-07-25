export type NotificationType = 'payment' | 'agreement' | 'tax' | 'system' | 'fraud'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  actionUrl?: string
  createdAt: string
}

export interface FraudFlag {
  id: string
  type: 'payment_mismatch' | 'multiple_payments' | 'unregistered_property' | 'no_payment_activity' | 'frequent_modifications'
  severity: 'low' | 'medium' | 'high'
  description: string
  relatedEntityId: string
  relatedEntityType: 'agreement' | 'payment' | 'property'
  status: 'flagged' | 'reviewing' | 'resolved' | 'dismissed'
  createdAt: string
}

export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  entity: string
  entityId: string
  oldValue?: string
  newValue?: string
  ipAddress?: string
  createdAt: string
}
