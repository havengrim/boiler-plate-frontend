    
import { requests } from "@/data/vehicleRequest"
import type { CalendarEvent } from "./Calendar"
import Calendar from "./Calendar"


// Map vehicle request status 'Approved' to CalendarEvent format
function mapRequestsToEvents() {
  return requests
    .filter(r => r.status === "Approved")
    .map<CalendarEvent>(r => ({
      id: `vr-${r.id}`,
      title: `${r.requesterName} — ${r.place}`,
      date: new Date(r.dateFrom),
      endDate: new Date(r.dateTo),
      requester: r.requesterName,
      requesterCode: r.requesterCode,
      members: r.members ?? [],
      color: r.statusColor === "green" ? "#10B981" : "#3B82F6",
      description: r.purpose,
      travelTicketUrl: r.travelTicketUrl,
      vehicle: r.vehicle,
      driver: r.driver,
    }))
}

export default function VehicleRequestsCalendar() {
  const events = mapRequestsToEvents()
  return <Calendar initialEvents={events} />
}
