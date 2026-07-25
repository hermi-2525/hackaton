import { DashboardLayout } from '@/components/layout'
import { StatusBadge, Modal, SearchFilter } from '@/components/shared'
import { mockBuildings } from '@/lib/mockBuildings'
import { useState } from 'react'
import { Building2, Plus, MapPin, Layers, Edit, Trash2 } from 'lucide-react'
import type { UserRole } from '@/types'

export function Buildings() {
  const [buildings, setBuildings] = useState(mockBuildings)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [newBuilding, setNewBuilding] = useState({
    name: '',
    address: '',
    city: '',
    region: '',
    numberOfFloors: 1,
    numberOfUnits: 1,
  })

  const filteredBuildings = buildings.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.propertyId.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAdd = () => {
    const building = {
      id: 'bld-' + Date.now(),
      ...newBuilding,
      propertyId: 'PROP-' + String(Math.floor(Math.random() * 999999)).padStart(6, '0'),
      owner: {
        id: 'usr-001',
        email: 'abebe@example.com',
        roles: ['owner'] as UserRole[],
      activeRole: 'owner' as UserRole,
        firstName: 'Abebe',
        lastName: 'Kebede',
        phone: '+251911223344',
        businessName: 'Abebe Trading PLC',
        createdAt: '2025-01-15',
      },
      status: 'PENDING_VERIFICATION' as const,
      createdAt: new Date().toISOString(),
    }
    setBuildings([...buildings, building])
    setShowAddModal(false)
    setNewBuilding({ name: '', address: '', city: '', region: '', numberOfFloors: 1, numberOfUnits: 1 })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Buildings</h2>
            <p className="text-muted-foreground">Manage your registered properties</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Add Building
          </button>
        </div>

        <SearchFilter placeholder="Search buildings..." onSearch={setSearchQuery} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBuildings.map((building) => (
            <div key={building.id} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <Building2 className="h-5 w-5 text-blue-600" />
                </div>
                <StatusBadge status={building.status} />
              </div>
              <h3 className="font-semibold text-lg mb-1">{building.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{building.propertyId}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{building.address}, {building.city}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Layers className="h-4 w-4" />
                  <span>{building.numberOfFloors} floors, {building.numberOfUnits} units</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t">
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50">
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50">
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add Building">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Building Name</label>
              <input
                type="text"
                value={newBuilding.name}
                onChange={(e) => setNewBuilding({ ...newBuilding, name: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="e.g., ABC Business Center"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Address</label>
              <input
                type="text"
                value={newBuilding.address}
                onChange={(e) => setNewBuilding({ ...newBuilding, address: e.target.value })}
                className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">City</label>
                <input
                  type="text"
                  value={newBuilding.city}
                  onChange={(e) => setNewBuilding({ ...newBuilding, city: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Region</label>
                <input
                  type="text"
                  value={newBuilding.region}
                  onChange={(e) => setNewBuilding({ ...newBuilding, region: e.target.value })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1.5">Number of Floors</label>
                <input
                  type="number"
                  min={1}
                  value={newBuilding.numberOfFloors}
                  onChange={(e) => setNewBuilding({ ...newBuilding, numberOfFloors: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Number of Units</label>
                <input
                  type="number"
                  min={1}
                  value={newBuilding.numberOfUnits}
                  onChange={(e) => setNewBuilding({ ...newBuilding, numberOfUnits: Number(e.target.value) })}
                  className="w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                className="flex-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90"
              >
                Add Building
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  )
}
