export type Vehicles = {
  id: number
  makeAndModel: string
  plateNumber: string
  type: string
  assignedUnit?: string
  driver?: string
  status: 'Active' | 'Inactive' | 'Under Maintenance' | string
  date: string
}

export const vehicles: Vehicles[] = [
  {
    id: 1,
    makeAndModel: 'Toyota Hiace 2019',
    plateNumber: 'ABC-1234',
    type: 'Van',
    assignedUnit: 'Logistics',
    driver: 'Juan Dela Cruz',
    status: 'Under Maintenance',
    date: '2026-03-05',
  },
  {
    id: 2,
    makeAndModel: 'Mitsubishi L300',
    plateNumber: 'BCD-2345',
    type: 'Van',
    assignedUnit: 'Maintenance',
    driver: 'Maria Santos',
    status: 'Inactive',
    date: '2026-02-20',
  },
  {
    id: 3,
    makeAndModel: 'Toyota Corolla 2018',
    plateNumber: 'CDE-3456',
    type: 'Sedan',
    assignedUnit: 'Admin',
    driver: 'Ramon Reyes',
    status: 'Pending',
    date: '2026-01-12',
  },
  {
    id: 4,
    makeAndModel: 'Isuzu D-Max',
    plateNumber: 'DEF-4567',
    type: 'Pickup',
    assignedUnit: 'Field Ops',
    driver: 'Liza Ramos',
    status: 'Active',
    date: '2026-03-01',
  },
  {
    id: 5,
    makeAndModel: 'Ford Ranger',
    plateNumber: 'EFG-5678',
    type: 'Pickup',
    assignedUnit: 'Security',
    driver: 'Mark Tan',
    status: 'Active',
    date: '2025-12-15',
  },
  {
    id: 6,
    makeAndModel: 'Nissan Urvan',
    plateNumber: 'FGH-6789',
    type: 'Van',
    assignedUnit: 'HR',
    driver: 'Ana Lopez',
    status: 'Inactive',
    date: '2026-02-01',
  },
  {
    id: 7,
    makeAndModel: 'Honda Civic 2020',
    plateNumber: 'GHI-7890',
    type: 'Sedan',
    assignedUnit: 'Executive',
    driver: 'Carlos Pineda',
    status: 'Active',
    date: '2026-03-08',
  },
  {
    id: 8,
    makeAndModel: 'Hyundai H100',
    plateNumber: 'HIJ-8901',
    type: 'Van',
    assignedUnit: 'Logistics',
    driver: 'Grace Lim',
    status: 'Pending',
    date: '2026-02-25',
  },
  
]