import type { User } from './user'
import type { Building, Room } from './property'

export type AgreementStatus =
  | 'DRAFT'
  | 'PENDING_TENANT_ACCEPTANCE'
  | 'ACCEPTED'
  | 'ACTIVE'
  | 'EXPIRED'
  | 'TERMINATED'

export interface RentalAgreement {
  id: string
  landlord: User
  tenant: User
  building: Building
  room: Room
  monthlyRent: number
  paymentFrequency: 'monthly' | 'quarterly' | 'annually'
  dueDate: number
  startDate: string
  endDate: string
  status: AgreementStatus
  version: number
  amendments: Amendment[]
  terms?: string
  createdAt: string
  acceptedAt?: string
}

export interface Amendment {
  id: string
  agreementId: string
  field: string
  oldValue: string
  newValue: string
  requestedBy: string
  acceptedBy?: string
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: string
}
