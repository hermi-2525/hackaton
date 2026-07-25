import type { User } from './user'

export type PropertyStatus = 'PENDING_VERIFICATION' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED'

export interface Building {
  id: string
  name: string
  address: string
  propertyId: string
  city: string
  region: string
  numberOfFloors: number
  numberOfUnits: number
  owner: User
  status: PropertyStatus
  description?: string
  createdAt: string
}

export interface Floor {
  id: string
  number: number
  buildingId: string
  rooms: Room[]
}

export interface Room {
  id: string
  number: string
  floorId: string
  buildingId: string
  building?: Building
  floor?: Floor
  rentPrice: number
  status: 'available' | 'occupied' | 'maintenance'
  tenant?: User
  images: string[]
  description?: string
  area?: number
}
