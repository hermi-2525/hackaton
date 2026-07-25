export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const PROPERTY_STATUSES = {
  PENDING_VERIFICATION: 'PENDING_VERIFICATION',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
  SUSPENDED: 'SUSPENDED',
} as const

export const AGREEMENT_STATUSES = {
  DRAFT: 'DRAFT',
  PENDING_TENANT_ACCEPTANCE: 'PENDING_TENANT_ACCEPTANCE',
  ACCEPTED: 'ACCEPTED',
  ACTIVE: 'ACTIVE',
  EXPIRED: 'EXPIRED',
  TERMINATED: 'TERMINATED',
} as const

export const PAYMENT_STATUSES = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const

export const USER_ROLES = {
  TENANT: 'tenant',
  OWNER: 'owner',
  GOVERNMENT: 'government',
} as const
