import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import React from "react";
import { ClipboardList, Users, Ticket, Calendar as CalendarIcon, Clock, MapPin, CalendarX2, Bookmark, Car, UserRound } from "lucide-react"
import { images } from "@/assets/images"
import { PDFViewer } from "@embedpdf/react-pdf-viewer"
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty"

 
// ─── Types ────────────────────────────────────────────────────────────────────
type ViewMode = "month" | "week" | "day" | "agenda";
 
export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  endDate?: Date;
  color: string;
  allDay?: boolean;
  description?: string;
  requester?: string;
  requesterCode?: string;
  members?: string[];
  travelTicketUrl?: string;
  vehicle?: {
    makeAndModel: string;
    plateNumber: string;
    type: string;
    status: string;
    assignedUnit?: string;
  };
  driver?: {
    name: string;
    licenseNumber: string;
    licenseExpiryDate: string;
    type?: string;
    status: string;
  };
}
 
// ─── Constants ────────────────────────────────────────────────────────────────
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
// const EVENT_COLORS = [
//   "#4F86F7","#57BB8A","#F4511E","#F6BF26","#A142F4","#039BE5","#E67C73",
// ];
 
const SAMPLE_EVENTS: CalendarEvent[] = [
  { id:"1", title:"Team Standup", date: setTime(new Date(), 9, 0), endDate: setTime(new Date(), 9, 30), color:"#4F86F7",
    vehicle: { makeAndModel: "Toyota Hiace 2019", plateNumber: "ABC-1234", type: "Van", status: "Active", assignedUnit: "Logistics" },
    driver: { name: "Juan Dela Cruz", licenseNumber: "AB1234567", licenseExpiryDate: "2026-12-31", type: "Full-time", status: "Active" } },
  { id:"2", title:"Lunch with Sarah", date: setTime(new Date(), 12, 30), endDate: setTime(new Date(), 13, 30), color:"#57BB8A" },
  { id:"3", title:"Product Review", date: setTime(addDays(new Date(), 1), 14, 0), endDate: setTime(addDays(new Date(), 1), 15, 0), color:"#F4511E",
    vehicle: { makeAndModel: "Honda Civic 2020", plateNumber: "GHI-7890", type: "Sedan", status: "Active", assignedUnit: "Executive" },
    driver: { name: "Carlos Pineda", licenseNumber: "GH5556667", licenseExpiryDate: "2027-03-20", type: "Full-time", status: "Active" } },
  { id:"4", title:"Sprint Planning", date: setTime(addDays(new Date(), 2), 10, 0), endDate: setTime(addDays(new Date(), 2), 11, 30), color:"#A142F4" },
  { id:"6", title:"Design Workshop", date: setTime(addDays(new Date(), 4), 13, 0), endDate: setTime(addDays(new Date(), 4), 16, 0), color:"#039BE5",
    vehicle: { makeAndModel: "Isuzu D-Max", plateNumber: "DEF-4567", type: "Pickup", status: "Active", assignedUnit: "Field Ops" },
    driver: { name: "Liza Ramos", licenseNumber: "DE3334445", licenseExpiryDate: "2026-08-15", type: "Contractor", status: "Active" } },
];
 
// ─── Helpers ──────────────────────────────────────────────────────────────────
function addDays(d: Date, n: number) { const r = new Date(d); r.setDate(r.getDate() + n); return r; }
function startOf(d: Date) { const r = new Date(d); r.setHours(0, 0, 0, 0); return r; }
function setTime(d: Date, h: number, m: number) { const r = new Date(d); r.setHours(h, m, 0, 0); return r; }
function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function formatTime(d: Date) {
  const h = d.getHours(), m = d.getMinutes();
  return `${h % 12 || 12}${m > 0 ? ":" + String(m).padStart(2, "0") : ""}${h >= 12 ? "PM" : "AM"}`;
}
function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map(n => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
// function uid() { return Math.random().toString(36).slice(2); }
 
// ─── Event Chip ───────────────────────────────────────────────────────────────
function EventChip({ event, onClick }: { event: CalendarEvent; onClick: () => void }) {
  const displayText = event.allDay ? event.title : `${formatTime(event.date)} ${event.title}`

  return (
    <Badge
      onClick={e => { e.stopPropagation(); onClick(); }}
      title={displayText}
      className="cursor-pointer inline-block truncate text-xs max-w-full whitespace-nowrap"
      style={{ backgroundColor: event.color, color: 'white' }}
    >
      {displayText}
    </Badge>
  )
}
 
// ─── Current Time Line ────────────────────────────────────────────────────────
function CurrentTimeLine() {
  const now = new Date();
  const top = now.getHours() * 60 + now.getMinutes();
  return (
    <div className="absolute w-full flex items-center pointer-events-none z-10" style={{ top }}>
      <div className="w-14 flex justify-end pr-1">
        <div className="w-2 h-2 rounded-full bg-red-500" />
      </div>
      <div className="flex-1 border-t-2 border-red-500" />
    </div>
  );
}
 
// ─── Month View ───────────────────────────────────────────────────────────────
function MonthView({ current, events, today, onEventClick }: {
  current: Date; events: CalendarEvent[]; today: Date;
  onEventClick: (e: CalendarEvent) => void;
}) {
  const firstDay = new Date(current.getFullYear(), current.getMonth(), 1).getDay();
  const daysInMonth = new Date(current.getFullYear(), current.getMonth() + 1, 0).getDate();
  const prevMonthDays = new Date(current.getFullYear(), current.getMonth(), 0).getDate();

  const cells: Date[] = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push(new Date(current.getFullYear(), current.getMonth() - 1, prevMonthDays - i));
  for (let i = 1; i <= daysInMonth; i++) cells.push(new Date(current.getFullYear(), current.getMonth(), i));
  while (cells.length % 7 !== 0) cells.push(new Date(current.getFullYear(), current.getMonth() + 1, cells.length - daysInMonth - firstDay + 1));

  return (
    <div className="flex flex-col flex-1 overflow-auto">
      <div className="grid grid-cols-7 border-b border-gray-200">
        {DAYS.map(d => (
          <div key={d} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 flex-1" style={{ gridTemplateRows: `repeat(${cells.length / 7}, minmax(140px, 1fr))` }}>
        {cells.map((date, i) => {
          const isCurrentMonth = date.getMonth() === current.getMonth();
          const isToday = isSameDay(date, today);
          const dayEvents = events.filter(e => isSameDay(e.date, date));
          return (
            <div
              key={i}
              className={`border-b border-r border-gray-100 p-1 hover:bg-gray-50 transition-colors overflow-hidden ${!isCurrentMonth ? "bg-gray-50/60" : "bg-white"}`}
            >
              <div className="flex items-center mb-1">
                <span className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium ${isToday ? "bg-blue-600 text-white" : isCurrentMonth ? "text-gray-800" : "text-gray-400"}`}>
                  {date.getDate()}
                </span>
              </div>
              <div className="space-y-0.5 max-w-full">
                {dayEvents.slice(0, 3).map(ev => (
                  <EventChip key={ev.id} event={ev} onClick={() => onEventClick(ev)} />
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-[11px] text-gray-400 px-1">+{dayEvents.length - 3} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
 
// ─── Week View ────────────────────────────────────────────────────────────────
function WeekView({ current, events, today, onEventClick }: {
  current: Date; events: CalendarEvent[]; today: Date;
  onEventClick: (e: CalendarEvent) => void;
}) {
  const weekStart = new Date(current);
  weekStart.setDate(current.getDate() - current.getDay());
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
 
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="grid border-b border-gray-200 bg-white shrink-0" style={{ gridTemplateColumns: "56px repeat(7,1fr)" }}>
        <div />
        {days.map((d, i) => {
          const isToday = isSameDay(d, today);
          return (
            <div key={i} className="py-2 text-center border-l border-gray-100">
              <div className="text-xs font-medium text-gray-400 uppercase">{DAYS[i]}</div>
              <div className={`w-7 h-7 mx-auto flex items-center justify-center rounded-full text-sm font-semibold ${isToday ? "bg-blue-600 text-white" : "text-gray-800"}`}>
                {d.getDate()}
              </div>
            </div>
          );
        })}
      </div>
      {/* All-day row */}
      <div className="grid border-b border-gray-100 bg-gray-50/40 shrink-0" style={{ gridTemplateColumns: "56px repeat(7,1fr)" }}>
        <div className="text-[10px] text-gray-400 text-right pr-2 pt-1 pb-1">all‑day</div>
        {days.map((d, i) => {
          const allDay = events.filter(e => e.allDay && isSameDay(e.date, d));
          return (
            <div key={i} className="border-l border-gray-100 p-1 min-h-6">
              {allDay.map(ev => <EventChip key={ev.id} event={ev} onClick={() => onEventClick(ev)} />)}
            </div>
          );
        })}
      </div>
      {/* Time grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="relative" style={{ height: `${24 * 60}px` }}>
          {HOURS.map(h => (
            <div key={h} className="absolute w-full flex" style={{ top: h * 60 }}>
              <div className="w-14 text-right pr-2 -mt-2.5 text-[10px] text-gray-400 select-none">
                {h === 0 ? "" : h < 12 ? `${h}AM` : h === 12 ? "12PM" : `${h - 12}PM`}
              </div>
              <div className="flex-1 border-t border-gray-100" />
            </div>
          ))}
          <CurrentTimeLine />
          <div className="absolute inset-0 ml-14 grid" style={{ gridTemplateColumns: "repeat(7,1fr)" }}>
            {days.map((d, di) => {
              const dayEvents = events.filter(e => !e.allDay && isSameDay(e.date, d));
              return (
                <div
                  key={di}
                  className="relative border-l border-gray-100"
                >
                  {dayEvents.map(ev => {
                    const top = ev.date.getHours() * 60 + ev.date.getMinutes();
                    const end = ev.endDate ? ev.endDate.getHours() * 60 + ev.endDate.getMinutes() : top + 60;
                    return (
                      <div
                        key={ev.id}
                        onClick={e => { e.stopPropagation(); onEventClick(ev); }}
                        className="absolute left-0.5 right-0.5 rounded text-white text-[11px] font-medium px-1.5 py-1 overflow-hidden cursor-pointer hover:opacity-90 shadow-sm"
                        style={{ top, height: Math.max(end - top, 28), backgroundColor: ev.color }}
                      >
                        <div className="font-semibold truncate">{ev.title}</div>
                        <div className="opacity-90">{formatTime(ev.date)}{ev.endDate ? ` – ${formatTime(ev.endDate)}` : ""}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── Day View ─────────────────────────────────────────────────────────────────
function DayView({ current, events, onEventClick }: {
  current: Date; events: CalendarEvent[];
  onEventClick: (e: CalendarEvent) => void;
}) {
  const dayEvents = events.filter(e => !e.allDay && isSameDay(e.date, current));
  const allDayEvents = events.filter(e => e.allDay && isSameDay(e.date, current));
 
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {allDayEvents.length > 0 && (
        <div className="border-b border-gray-100 bg-gray-50/40 px-4 py-2 flex gap-2 shrink-0">
          {allDayEvents.map(ev => <EventChip key={ev.id} event={ev} onClick={() => onEventClick(ev)} />)}
        </div>
      )}
      <div className="flex-1 overflow-y-auto">
        <div className="relative" style={{ height: `${24 * 60}px` }}>
          {HOURS.map(h => (
            <div key={h} className="absolute w-full flex" style={{ top: h * 60 }}>
              <div className="w-16 text-right pr-3 -mt-2.5 text-[10px] text-gray-400 select-none">
                {h === 0 ? "" : h < 12 ? `${h}:00 AM` : h === 12 ? "12:00 PM" : `${h - 12}:00 PM`}
              </div>
              <div className="flex-1 border-t border-gray-100" />
            </div>
          ))}
          <CurrentTimeLine />
          <div className="absolute inset-0 ml-16">
            {dayEvents.map(ev => {
              const top = ev.date.getHours() * 60 + ev.date.getMinutes();
              const end = ev.endDate ? ev.endDate.getHours() * 60 + ev.endDate.getMinutes() : top + 60;
              return (
                <div
                  key={ev.id}
                  onClick={e => { e.stopPropagation(); onEventClick(ev); }}
                  className="absolute left-1 right-4 rounded-lg text-white px-3 py-2 cursor-pointer hover:opacity-90 shadow-sm"
                  style={{ top, height: Math.max(end - top, 28), backgroundColor: ev.color }}
                >
                  <div className="font-semibold text-sm">{ev.title}</div>
                  <div className="text-xs opacity-90">{formatTime(ev.date)}{ev.endDate ? ` – ${formatTime(ev.endDate)}` : ""}</div>
                  {ev.description && <div className="text-xs opacity-80 mt-0.5">{ev.description}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
 
// ─── Agenda View ──────────────────────────────────────────────────────────────
function AgendaView({ current, events, onEventClick }: {
  current: Date; events: CalendarEvent[]; onEventClick: (e: CalendarEvent) => void;
}) {
  const upcoming = events
    .filter(e => e.date >= startOf(current))
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 50);
 
  const grouped: Record<string, CalendarEvent[]> = {};
  for (const ev of upcoming) {
    const key = ev.date.toDateString();
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(ev);
  }
 
  if (!upcoming.length) {
    return (
      <Empty className="flex-1 border-0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CalendarX2 />
          </EmptyMedia>
          <EmptyTitle>No upcoming events</EmptyTitle>
          <EmptyDescription>There are no scheduled events from this date onward.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
 
  return (
    <div className="flex-1 overflow-y-auto px-4 py-2">
      {Object.entries(grouped).map(([dateStr, dayEvents]) => {
        const d = new Date(dateStr);
        const isToday = isSameDay(d, new Date());
        return (
          <div key={dateStr} className="flex gap-4 py-3 border-b border-gray-100 last:border-0">
            <div className="shrink-0 text-right">
              <div className={`text-xs font-bold uppercase ${isToday ? "text-blue-600" : "text-gray-400"}`}>{DAYS[d.getDay()]}</div>
              <div className={`text-xl font-bold ${isToday ? "text-blue-600" : "text-gray-800"}`}>{d.getDate()}</div>
              <div className="text-xs text-gray-400">{MONTHS[d.getMonth()].slice(0, 3)}</div>
            </div>
            <div className="flex-1 space-y-1.5">
              {dayEvents.map(ev => (
                <div
                  key={ev.id}
                  onClick={() => onEventClick(ev)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group"
                >
                  <div className="w-1 self-stretch rounded-full" style={{ backgroundColor: ev.color }} />
                  <div>
                    <div className="font-medium text-sm text-gray-800 group-hover:text-blue-600 transition-colors">{ev.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {ev.allDay ? "All day" : `${formatTime(ev.date)}${ev.endDate ? ` – ${formatTime(ev.endDate)}` : ""}`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
 
// ─── Travel Ticket PDF Viewer ─────────────────────────────────────────────────
function TravelTicketViewer({ url }: { url: string }) {
  return (
    <div className="flex-1 relative min-h-0" style={{ minHeight: 0 }}>
      <PDFViewer
        key={url}
        config={{
          src: url,
          theme: { preference: 'light' },
          tabBar: 'never',
          disabledCategories: ['annotation', 'redaction', 'panel-comment', 'document-open', 'document-close', 'document-protect']
        }}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}

// ─── Event Detail Modal ───────────────────────────────────────────────────────
type ModalTab = "details" | "members" | "ticket" | "vehicle";

function EventModal({ event, onClose }: {
  event: CalendarEvent; onClose: () => void;
}) {
  const [tab, setTab] = useState<ModalTab>("details");
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  if (!event) return null;

  const namePart = event.title.includes(" — ") ? event.title.split(" — ")[0] : event.title;
  const locationPart = event.title.includes(" — ") ? event.title.split(" — ").slice(1).join(" — ") : "";

  const tabs: { key: ModalTab; icon: React.ReactNode; label: string }[] = [
    { key: "details", icon: <ClipboardList className="w-4 h-4" />, label: "Request Details" },
    { key: "members", icon: <Users className="w-4 h-4" />, label: "Members" },
    { key: "vehicle", icon: <Car className="w-4 h-4" />, label: "Vehicle & Driver" },
    { key: "ticket",  icon: <Ticket className="w-4 h-4" />, label: "Travel Ticket" },
  ];

  return (
    <>
    <Dialog open onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="bg-white border-0 p-0 w-full max-w-[95vw] sm:max-w-lg md:max-w-2xl lg:max-w-4xl">
        <div className="flex flex-col sm:flex-row h-[85vh] sm:h-150">
          {/* ── Sidebar — horizontal tabs on mobile, vertical on sm+ ── */}
          <div className="flex flex-row sm:flex-col sm:w-48 shrink-0 bg-gray-50 border-b sm:border-b-0 sm:border-r border-gray-200 sm:rounded-l-lg p-2 sm:p-3 gap-1">
            {tabs.map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 sm:gap-2.5 px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors text-left flex-1 sm:flex-none sm:w-full justify-center sm:justify-start
                  ${tab === t.key ? "bg-blue-50 text-blue-700" : "text-gray-500 hover:bg-gray-100"}`}
              >
                {t.icon}
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>

          {/* ── Content ── */}
          <div className="flex-1 p-4 sm:p-6 flex flex-col min-h-0 overflow-hidden">
            {/* Header */}
            <div className="mb-1">
              <h3 className="text-base font-semibold text-gray-900">
                {tab === "details" ? "Request Details" : tab === "members" ? "Members" : tab === "vehicle" ? "Vehicle & Driver" : "Travel Ticket"}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">{namePart} &middot; {event.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
            </div>

            <div className="border-t border-gray-100 my-3" />

            {/* Tab: Request Details */}
            {tab === "details" && (
              <div className="space-y-3.5 text-sm flex-1">
                {event.requesterCode && <DetailRow icon={<Bookmark className="w-4 h-4" />} label="Requester Code" value={event.requesterCode} />}
                <DetailRow icon={<ClipboardList className="w-4 h-4" />} label="Event" value={event.description ?? namePart} />
                {/* <DetailRow icon={<Users className="w-4 h-4" />} label="Requester" value={event.requester ?? namePart} /> */}
                <DetailRow icon={<CalendarIcon className="w-4 h-4" />} label="Date" value={event.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })} />
                {!event.allDay && (
                  <DetailRow icon={<Clock className="w-4 h-4" />} label="Time" value={`${formatTime(event.date)}${event.endDate ? ` – ${formatTime(event.endDate)}` : ""}`} />
                )}
                {locationPart && <DetailRow icon={<MapPin className="w-4 h-4" />} label="Location" value={locationPart} />}
                {event.travelTicketUrl && (
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xs text-gray-400">Attached Document</p>
                    <div
                      className="rounded-lg border border-gray-100 overflow-hidden flex items-start gap-3 p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => setPdfPreviewUrl(event.travelTicketUrl!)}
                    >
                      <div className="overflow-hidden shrink-0 flex items-center justify-center" style={{ width: 72, height: 92 }}>
                        <img src={images.pdf} alt="PDF Icon" className="w-10 h-10" />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0 flex-1 pt-1">
                        <p className="text-sm font-medium text-gray-900 truncate">{event.travelTicketUrl.split('/').pop()}</p>
                        <p className="text-xs text-gray-400">PDF Document</p>
                        <p className="text-xs text-blue-600 mt-1">Click to view</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Members */}
            {tab === "members" && (
              <div className="flex-1 overflow-auto">
                {event.members && event.members.length > 0 ? (
                  <div className="space-y-3">
                    {event.members.map((m, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-sm font-semibold shrink-0">
                          {getInitials(m)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">{m}</div>
                          <div className="text-xs text-gray-400">Member</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">No members assigned.</p>
                )}
              </div>
            )}

            {/* Tab: Travel Ticket */}
            {tab === "vehicle" && (
              <div className="flex-1 overflow-y-auto space-y-4">
                {/* Vehicle Card */}
                <div className="rounded-lg border border-gray-100 overflow-hidden">
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 border-b border-gray-100">
                    <Car className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Assigned Vehicle</span>
                  </div>
                  {event.vehicle ? (
                    <div className="px-4 py-3 space-y-2.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50">
                          <Car className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{event.vehicle.makeAndModel}</p>
                          <p className="text-xs text-gray-400">{event.vehicle.plateNumber}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-wide">Type</p>
                          <p className="text-sm text-gray-800">{event.vehicle.type}</p>
                        </div>
                        {event.vehicle.assignedUnit && (
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wide">Assigned Unit</p>
                            <p className="text-sm text-gray-800">{event.vehicle.assignedUnit}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="px-4 py-3 text-sm text-gray-400">No vehicle assigned.</p>
                  )}
                </div>

                {/* Driver Card */}
                <div className="rounded-lg border border-gray-100 overflow-hidden">
                  <div className="flex items-center gap-2 bg-gray-50 px-4 py-2.5 border-b border-gray-100">
                    <UserRound className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Driver Profile</span>
                  </div>
                  {event.driver ? (() => {
                    const driverInitials = event.driver.name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase()
                    return (
                      <div className="px-4 py-3 space-y-2.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                            {driverInitials}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{event.driver.name}</p>
                            {event.driver.type && <p className="text-xs text-gray-400">{event.driver.type}</p>}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wide">License No.</p>
                            <p className="text-sm text-gray-800">{event.driver.licenseNumber}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wide">Expiry Date</p>
                            <p className="text-sm text-gray-800">{new Date(event.driver.licenseExpiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })() : (
                    <p className="px-4 py-3 text-sm text-gray-400">No driver assigned.</p>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Travel Ticket */}
            {tab === "ticket" && (
              event.travelTicketUrl ? (
                <TravelTicketViewer url={event.travelTicketUrl} />
              ) : (
                <Empty className="flex-1 border-0">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Ticket />
                    </EmptyMedia>
                    <EmptyTitle>No travel ticket</EmptyTitle>
                    <EmptyDescription>No travel ticket has been attached to this request.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )
            )}

            {/* Footer */}
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100 shrink-0">
              {tab === "ticket" && event.travelTicketUrl && (
                <a href={event.travelTicketUrl} download className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download
                </a>
              )}
              <Button onClick={onClose} variant="outline">Close</Button>
              {/* <Button className="bg-blue-600 text-white hover:bg-blue-700">Confirm Attendance</Button> */}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>

    {/* PDF Preview Dialog */}
    <Dialog open={!!pdfPreviewUrl} onOpenChange={(open) => { if (!open) setPdfPreviewUrl(null) }}>
      <DialogContent className="bg-white border-0 p-0 sm:max-w-5xl flex flex-col" style={{ height: '90vh' }}>
        <DialogHeader className="px-4 pt-4 pb-2 border-b border-gray-100 shrink-0">
          <DialogTitle className="text-base">Document Preview</DialogTitle>
        </DialogHeader>
        <div style={{ height: 'calc(90vh - 57px)', minHeight: 0 }}>
          {pdfPreviewUrl && (
            <PDFViewer
              key={pdfPreviewUrl}
              config={{
                src: pdfPreviewUrl!,
                theme: { preference: 'light' },
                tabBar: 'never',
                disabledCategories: ['annotation', 'redaction', 'panel-comment', 'document-open', 'document-close', 'document-protect']
              }}
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
    </>  
  )
}

function DetailRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-gray-400 mt-0.5 shrink-0">{icon}</span>
      <div>
        <div className="text-xs text-gray-400 font-medium">{label}</div>
        <div className="text-gray-800">{value}</div>
      </div>
    </div>
  );
}
 
// Add-event flow removed per request (creation modal and inline add removed)
 
// ─── Calendar Component ───────────────────────────────────────────────────────
// Drop this anywhere in your dashboard. It fills its container via flex.
// Props are all optional — pass your own events & handler to control externally.
interface CalendarProps {
  initialEvents?: CalendarEvent[];
  onEventsChange?: (events: CalendarEvent[]) => void;
}
 
export default function Calendar({ initialEvents = SAMPLE_EVENTS }: CalendarProps) {
  const today = startOf(new Date());
 
  const [current, setCurrent] = useState(new Date());
  const [view, setView] = useState<ViewMode>("month");
  const [events] = useState<CalendarEvent[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
 

 
  const navigate = useCallback((dir: -1 | 0 | 1) => {
    if (dir === 0) { setCurrent(new Date()); return; }
    setCurrent(c => {
      const n = new Date(c);
      if (view === "month") n.setMonth(n.getMonth() + dir);
      else if (view === "week") n.setDate(n.getDate() + dir * 7);
      else n.setDate(n.getDate() + dir);
      return n;
    });
  }, [view]);
 
  const headerLabel = (() => {
    if (view === "month") return `${MONTHS[current.getMonth()]} ${current.getFullYear()}`;
    if (view === "week") {
      const ws = new Date(current);
      ws.setDate(current.getDate() - current.getDay());
      const we = addDays(ws, 6);
      return ws.getMonth() === we.getMonth()
        ? `${MONTHS[ws.getMonth()]} ${ws.getFullYear()}`
        : `${MONTHS[ws.getMonth()].slice(0, 3)} – ${MONTHS[we.getMonth()].slice(0, 3)} ${we.getFullYear()}`;
    }
    return current.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  })();
 
  return (
    <div className="flex flex-col h-full w-full min-h-[75vh] bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* ── Toolbar ── */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 shrink-0 flex-wrap">
        {/* Left: nav */}
 
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Previous">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => navigate(1)} aria-label="Next">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
 
        <Button variant="outline" onClick={() => navigate(0)}>Today</Button>
 
        <span className="text-sm font-semibold text-gray-800 ml-1">{headerLabel}</span>
 
        {/* Right: View switcher */}
        <div className="ml-auto flex border border-gray-200 rounded-lg overflow-hidden">
          {(["day", "week", "month", "agenda"] as ViewMode[]).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs font-medium capitalize border-r last:border-r-0 border-gray-200 transition-colors
                ${view === v ? "bg-blue-50 text-blue-700" : "text-gray-500 hover:bg-gray-50"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
 
      {/* ── View content ── */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {view === "month" && (
          <MonthView
            current={current}
            events={events}
            today={today}
            onEventClick={setSelectedEvent}
          />
        )}
        {view === "week" && (
          <WeekView
            current={current}
            events={events}
            today={today}
            onEventClick={setSelectedEvent}
          />
        )}
        {view === "day" && (
          <DayView
            current={current}
            events={events}
            onEventClick={setSelectedEvent}
          />
        )}
        {view === "agenda" && (
          <AgendaView current={current} events={events} onEventClick={setSelectedEvent} />
        )}
      </div>
 
      {/* ── Modals ── */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}
      {/* add-event flow removed */}
    </div>
  );
}
 