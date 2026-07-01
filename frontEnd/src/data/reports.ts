export type RequestReport = {
  id: number
  requester: string
  date: string
  place: string
  purpose: string
  status: "Open" | "Closed" | "In Progress"
}

export const requestsReport: RequestReport[] = [
  { id: 1, requester: "Ana Gomez", date: "2026-03-10", place: "City A", purpose: "Client meeting", status: "Closed" },
  { id: 2, requester: "Ben Lee", date: "2026-03-11", place: "City B", purpose: "Site visit", status: "Open" },
  { id: 3, requester: "Carmen Yu", date: "2026-03-12", place: "City C", purpose: "Delivery", status: "In Progress" },
  { id: 4, requester: "Diego Ramos", date: "2026-03-13", place: "City D", purpose: "Pickup", status: "Closed" },
  { id: 5, requester: "Elena Park", date: "2026-03-14", place: "City E", purpose: "Maintenance", status: "Open" },
]

export type UtilizationReport = {
  id: number
  vehicle: string
  trips: number
  miles: number
  utilization: number // percent
}

export const utilizationReport: UtilizationReport[] = [
  { id: 1, vehicle: "Unit 101", trips: 12, miles: 430, utilization: 72 },
  { id: 2, vehicle: "Unit 102", trips: 8, miles: 210, utilization: 48 },
  { id: 3, vehicle: "Unit 103", trips: 15, miles: 610, utilization: 88 },
  { id: 4, vehicle: "Unit 104", trips: 4, miles: 95, utilization: 20 },
]
