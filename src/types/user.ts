export type UserRole = 'tenant' | 'owner' | 'government'

export interface User {
  id: string
  email: string
  roles: UserRole[]
  activeRole: UserRole
  firstName: string
  lastName: string
  phone: string
  tin?: string
  businessName?: string
  businessRegistrationNumber?: string
  businessType?: string
  avatar?: string
  createdAt: string
  isGovernmentOfficial?: boolean
  governmentAgency?: string
}
