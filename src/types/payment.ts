import type { User } from './user'
import type { Building, Room } from './property'
import type { RentalAgreement } from './agreement'

export type PaymentStatus = 'pending' | 'verified' | 'failed' | 'refunded'

export interface Payment {
  id: string
  agreement: RentalAgreement
  tenant: User
  landlord: User
  property: Building
  room: Room
  amount: number
  paymentDate: string
  paymentMethod: string
  transactionRef: string
  status: PaymentStatus
  receiptUrl?: string
  createdAt: string
}

export interface TaxRule {
  id: string
  name: string
  taxRate: number
  propertyType: string
  incomeCategory: string
  effectiveFrom: string
  effectiveTo?: string
  status: 'active' | 'inactive'
  conditions?: string
  createdBy: string
  createdAt: string
}

export interface TaxObligation {
  id: string
  landlord: User
  period: string
  totalIncome: number
  taxRule: TaxRule
  taxAmount: number
  taxPaid: number
  status: 'pending' | 'paid' | 'overdue' | 'partial'
  dueDate: string
  createdAt: string
}

export interface TaxPayment {
  id: string
  obligationId: string
  taxpayer: User
  amount: number
  paymentDate: string
  method: string
  reference: string
  status: 'pending' | 'verified' | 'failed'
}
