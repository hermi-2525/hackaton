import type { RentalAgreement } from '@/types'
import { mockUsers } from './mockData'
import { mockBuildings } from './mockBuildings'

export const mockAgreements: RentalAgreement[] = [
  // ABC Business Center (bld-001) agreements
  {
    id: 'AGR-2026-000001',
    landlord: mockUsers[0], // Abebe
    tenant: mockUsers[1], // Xavier (XYZ Consulting)
    building: mockBuildings[0],
    room: {
      id: 'rm-001',
      number: '302',
      floorId: 'fl-003',
      buildingId: 'bld-001',
      rentPrice: 25000,
      status: 'occupied',
      tenant: mockUsers[1],
      images: [],
      area: 45,
    },
    monthlyRent: 25000,
    paymentFrequency: 'monthly',
    dueDate: 30,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    terms: 'Standard rental terms apply. 30-day notice required for termination.',
    createdAt: '2025-12-15',
    acceptedAt: '2025-12-20',
  },
  {
    id: 'AGR-2026-000002',
    landlord: mockUsers[0], // Abebe
    tenant: mockUsers[3], // Fatuma
    building: mockBuildings[0],
    room: {
      id: 'rm-002',
      number: '105',
      floorId: 'fl-001',
      buildingId: 'bld-001',
      rentPrice: 18000,
      status: 'occupied',
      tenant: mockUsers[3],
      images: [],
      area: 30,
    },
    monthlyRent: 18000,
    paymentFrequency: 'monthly',
    dueDate: 15,
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    createdAt: '2026-02-10',
    acceptedAt: '2026-02-15',
  },
  {
    id: 'AGR-2026-000003',
    landlord: mockUsers[0], // Abebe
    tenant: mockUsers[4], // Dawit (as tenant)
    building: mockBuildings[0],
    room: {
      id: 'rm-003',
      number: '401',
      floorId: 'fl-004',
      buildingId: 'bld-001',
      rentPrice: 30000,
      status: 'occupied',
      tenant: mockUsers[4],
      images: [],
      area: 55,
    },
    monthlyRent: 30000,
    paymentFrequency: 'monthly',
    dueDate: 10,
    startDate: '2026-02-01',
    endDate: '2027-01-31',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    createdAt: '2026-01-20',
    acceptedAt: '2026-01-25',
  },

  // Unity Towers (bld-002) agreements
  {
    id: 'AGR-2026-000004',
    landlord: mockUsers[4], // Dawit
    tenant: mockUsers[1], // Xavier
    building: mockBuildings[1],
    room: {
      id: 'rm-010',
      number: '501',
      floorId: 'fl-010',
      buildingId: 'bld-002',
      rentPrice: 35000,
      status: 'occupied',
      tenant: mockUsers[1],
      images: [],
      area: 60,
    },
    monthlyRent: 35000,
    paymentFrequency: 'monthly',
    dueDate: 5,
    startDate: '2026-04-01',
    endDate: '2027-03-31',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    createdAt: '2026-03-15',
    acceptedAt: '2026-03-20',
  },
  {
    id: 'AGR-2026-000005',
    landlord: mockUsers[4], // Dawit
    tenant: mockUsers[3], // Fatuma
    building: mockBuildings[1],
    room: {
      id: 'rm-011',
      number: '203',
      floorId: 'fl-008',
      buildingId: 'bld-002',
      rentPrice: 22000,
      status: 'occupied',
      tenant: mockUsers[3],
      images: [],
      area: 35,
    },
    monthlyRent: 22000,
    paymentFrequency: 'monthly',
    dueDate: 20,
    startDate: '2026-05-01',
    endDate: '2027-04-30',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    createdAt: '2026-04-10',
    acceptedAt: '2026-04-15',
  },

  // Bole Medhanealem Tower (bld-004) agreements
  {
    id: 'AGR-2026-000006',
    landlord: mockUsers[4], // Dawit
    tenant: mockUsers[0], // Abebe (as tenant for this one)
    building: mockBuildings[3],
    room: {
      id: 'rm-020',
      number: '101',
      floorId: 'fl-020',
      buildingId: 'bld-004',
      rentPrice: 28000,
      status: 'occupied',
      tenant: mockUsers[0],
      images: [],
      area: 40,
    },
    monthlyRent: 28000,
    paymentFrequency: 'monthly',
    dueDate: 25,
    startDate: '2026-01-15',
    endDate: '2027-01-14',
    status: 'ACTIVE',
    version: 1,
    amendments: [],
    createdAt: '2026-01-05',
    acceptedAt: '2026-01-10',
  },
]
