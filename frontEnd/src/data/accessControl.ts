export type UserRecord = {
  id: number
  idNumber: string
  name: string
  role: string
  email: string
  status: "Active" | "Inactive" | "Pending"
}

export const users: UserRecord[] = [
  { id: 1, idNumber: "EMP-001", name: "Ana Gomez", role: "Admin", email: "ana.gomez@example.com", status: "Active" },
  { id: 2, idNumber: "EMP-002", name: "Ben Lee", role: "Manager", email: "ben.lee@example.com", status: "Active" },
  { id: 3, idNumber: "EMP-003", name: "Carmen Yu", role: "Driver", email: "carmen.yu@example.com", status: "Pending" },
  { id: 4, idNumber: "EMP-004", name: "Diego Ramos", role: "Mechanic", email: "diego.ramos@example.com", status: "Inactive" },
  { id: 5, idNumber: "EMP-005", name: "Elena Park", role: "Dispatcher", email: "elena.park@example.com", status: "Active" },
]
