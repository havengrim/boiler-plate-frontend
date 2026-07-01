export type Driver = {
	id: number
	lastName: string
	firstName: string
	middleName?: string
	licenseNumber: string
	licenseExpiryDate: string
	assignedVehicles: string[]
	status: 'Active' | 'Inactive' | 'For Review'
	contactNumber?: string
	email?: string
}

export const drivers: Driver[] = [
	{
		id: 1,
		lastName: 'Dela Cruz',
		firstName: 'Juan',
		middleName: 'S.',
		licenseNumber: 'AB1234567',
		licenseExpiryDate: '2026-12-31',
		assignedVehicles: ['Toyota Corolla - 1234'],
		status: 'Active',
		contactNumber: '09171234567',
		email: 'juan.delacruz@email.com',
	},
	{
		id: 2,
		lastName: 'Santos',
		firstName: 'Maria',
		licenseNumber: 'CD9876543',
		licenseExpiryDate: '2025-06-15',
		assignedVehicles: ['Hyundai Accent - 5678', 'Ford Ranger - 4321'],
		status: 'For Review',
		contactNumber: '09289876543',
		email: 'maria.santos@email.com',
	},
	{
		id: 3,
		lastName: 'Reyes',
		firstName: 'Ramon',
		licenseNumber: 'EF1112223',
		licenseExpiryDate: '2024-08-30',
		assignedVehicles: ['Hyundai Accent - 5678', 'Ford Ranger - 4321', 'Toyota Corolla - 1234'],
		status: 'Inactive',
		contactNumber: '09351112223',
		email: 'ramon.reyes@email.com',
	},
]

export default drivers
