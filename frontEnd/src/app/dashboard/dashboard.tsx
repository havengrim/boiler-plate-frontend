import { AppSidebar } from "@/components/app-sidebar"
import { MobileHeader } from "@/components/mobile-header"
import { Card, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { stats } from "@/data/stats"
import { requests } from "@/data/request"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Funnel, Search } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import NotificationBell from "@/components/notification-bell"

export default function Dashboard() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MobileHeader />
        <div className="flex flex-1 flex-col gap-4 bg-gray-100 p-4 pt-4 sm:p-6 lg:p-8">
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-semibold">Welcome back, <span className="text-blue-700">Angelo</span></h1>
                    <p className="text-md text-gray-600">Track vehicles with ease</p>
                </div>
              <div className="hidden items-center lg:flex">
                <NotificationBell />
              </div>
            </div>

          {/* Call-to-action banner */}
          {/* <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 sm:items-center">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
              <Clock className="h-4 w-4 text-blue-700" />
            </div>
            <div className="flex flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-900">Vehicle Request Deadline</p>
                <p className="text-xs text-blue-700">Vehicle requests must be submitted before <span className="font-bold">4:00 PM</span> daily. Late submissions will be processed the next business day.</p>
              </div>
              <a href="/vehicle-request" className="mt-2 shrink-0 rounded-lg bg-blue-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors sm:mt-0">
                Request Now
              </a>
            </div>
          </div> */}

          <div className="mt-2 grid w-full grid-cols-2 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.id} className="border-0 shadow-sm bg-white p-2">
                  <CardDescription className="p-0">
                    <div className="flex items-center gap-3 px-4 py-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 sm:h-12 sm:w-12 sm:rounded-2xl">
                        {stat.icon}
                      </div>
                      <div className="flex flex-col">
                        <p className="text-xs text-gray-500 sm:text-sm">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{stat.count}</p>
                      </div>
                    </div>
                  </CardDescription>
                </Card>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-4">
                <h3 className="text-2xl font-semibold">Your Recent Requests</h3>
              <div className="bg-white p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative w-full max-w-full sm:max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <Input placeholder="Search by name or email" className="pl-10 border-gray-200" />
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" aria-label="Filter" className="self-start border-gray-200 sm:self-auto">
                                <Funnel className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-white border-gray-100">
                            <DropdownMenuGroup>
                              <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                              <div>
                                <DropdownMenuItem><span>All</span></DropdownMenuItem>
                                <DropdownMenuItem><span>Approved</span></DropdownMenuItem>
                                <DropdownMenuItem><span>For Review</span></DropdownMenuItem>
                                <DropdownMenuItem><span>Denied</span></DropdownMenuItem>
                              </div>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                    <Table className="min-w-180">
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                        <TableHead className="w-25">Requester</TableHead>
                        <TableHead className="text-center">Date of Request</TableHead>
                        <TableHead>Place of Travel</TableHead>
                        <TableHead className="text-left">Purpose of Trip</TableHead>
                        <TableHead className="text-left">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody className="divide-y-0">
                      {requests.map((req) => {
                        const statusClasses =
                          req.status === 'Approved'
                            ? 'bg-green-100 text-green-700 border border-green-200 rounded-full px-3 py-1'
                            : req.status === 'Denied'
                            ? 'bg-red-100 text-red-700 border border-red-200 rounded-full px-3 py-1'
                            : 'bg-yellow-100 text-yellow-700 border border-yellow-200 rounded-full px-3 py-1'

                        return (
                          <TableRow key={req.id}>
                            <TableCell className="">
                              <div className="flex flex-col">
                                <span className="font-medium">{req.requesterName}</span>
                                <div className="text-gray-500">
                                  <span>{req.requesterCode}</span>
                                  <span className="mx-1">|</span>
                                  <span>{req.department}</span>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              {new Date(req.dateFrom).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              {' – '}
                              {new Date(req.dateTo).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </TableCell>
                            <TableCell>{req.place}</TableCell>
                            <TableCell className="text-left">{req.purpose}</TableCell>
                            <TableCell className="text-left">
                              <Badge className={statusClasses}>{req.status}</Badge>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                    </Table>
                    </div>
                </div>
            </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
