import { DashboardLayout } from '@/components/layout'
import { SearchFilter } from '@/components/shared'
import { useState } from 'react'
import { Building2, MapPin, DollarSign, Calendar, Eye } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

const availableProperties = [
  {
    id: 'rm-003',
    building: 'ABC Business Center',
    address: 'Bole Road, Addis Ababa',
    room: '401',
    floor: 4,
    rentPrice: 30000,
    area: 55,
    availableFrom: '2026-08-01',
    description: 'Spacious corner office with city view',
    propertyId: 'PROP-000123',
  },
  {
    id: 'rm-004',
    building: 'ABC Business Center',
    address: 'Bole Road, Addis Ababa',
    room: '201',
    floor: 2,
    rentPrice: 20000,
    area: 35,
    availableFrom: '2026-08-15',
    description: 'Cozy office space near elevator',
    propertyId: 'PROP-000123',
  },
  {
    id: 'rm-005',
    building: 'Unity Towers',
    address: 'Meskel Square, Addis Ababa',
    room: '503',
    floor: 5,
    rentPrice: 45000,
    area: 80,
    availableFrom: '2026-09-01',
    description: 'Premium office space with panoramic view',
    propertyId: 'PROP-000456',
  },
  {
    id: 'rm-006',
    building: 'Hawassa Commercial Hub',
    address: 'Main Street, Hawassa',
    room: '102',
    floor: 1,
    rentPrice: 15000,
    area: 25,
    availableFrom: '2026-08-01',
    description: 'Ground floor retail space',
    propertyId: 'PROP-000789',
  },
]

export function BrowseProperties() {
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState('')

  const filtered = availableProperties.filter((p) => {
    const matchesSearch =
      p.building.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPrice =
      !priceRange ||
      (priceRange === 'low' && p.rentPrice < 20000) ||
      (priceRange === 'mid' && p.rentPrice >= 20000 && p.rentPrice < 40000) ||
      (priceRange === 'high' && p.rentPrice >= 40000)
    return matchesSearch && matchesPrice
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Browse Properties</h2>
          <p className="text-muted-foreground">Find available offices and rental spaces</p>
        </div>

        <SearchFilter
          placeholder="Search by building or location..."
          onSearch={setSearchQuery}
          filters={[
            {
              label: 'Price Range',
              value: 'price',
              options: [
                { label: 'Under ETB 20,000', value: 'low' },
                { label: 'ETB 20,000 - 40,000', value: 'mid' },
                { label: 'Over ETB 40,000', value: 'high' },
              ],
            },
          ]}
          onFilterChange={(_name, value) => setPriceRange(value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((property) => (
            <div key={property.id} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <Building2 className="h-5 w-5 text-blue-600" />
                </div>
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                  Available
                </span>
              </div>
              <h3 className="font-semibold text-lg mb-1">{property.building}</h3>
              <p className="text-sm text-muted-foreground mb-3">Office {property.room}, Floor {property.floor}</p>
              <p className="text-sm text-muted-foreground mb-3">{property.description}</p>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{property.address}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-semibold text-foreground">{formatCurrency(property.rentPrice)}/month</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Available from {formatDate(property.availableFrom)}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-4 border-t">
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50">
                  <Eye className="h-3.5 w-3.5" />
                  View Details
                </button>
                <button className="flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-white hover:bg-primary/90">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
