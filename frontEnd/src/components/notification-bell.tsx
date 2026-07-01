import React from "react"
import { Link } from "react-router-dom"
import { Bell } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@/components/ui/empty"

export type NotificationItem = {
  id: number
  title: string
  time: string
  icon?: React.ReactNode
}

export default function NotificationBell({
  items,
}: {
  items?: NotificationItem[]
  className?: string
}) {
  const notifications =
    items ?? [
      { id: 1, title: "Your call has been confirmed.", time: "5 minutes ago" },
      { id: 2, title: "You have a new message!", time: "1 minute ago" },
      { id: 3, title: "Your subscription is expiring soon.", time: "2 hours ago" },
      { id: 4, title: "Your subscription is expiring soon.", time: "2 hours ago" },
      { id: 5, title: "Your subscription is expiring soon.", time: "2 hours ago" },
      { id: 6, title: "Your subscription is expiring soon.", time: "2 hours ago" },
      { id: 7, title: "Your subscription is expiring soon.", time: "2 hours ago" },
    ]

  return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="hover:cursor-pointer p-2 rounded-full hover:bg-gray-200">
                  <Bell className="w-5 h-5 text-gray-600" />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent side="bottom" align="end" className="sm:w-80 w-[calc(100vw-1rem)] max-w-120 max-h-120 overflow-y-auto bg-white border-gray-100 sm:mr-2 mr-2">
                <Card className="shadow-none border-0">
                <CardHeader className="border-b">
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>You have {notifications.length} new notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  {notifications.length === 0 ? (
                    <div className="w-full flex items-center justify-center">
                      <Empty className="w-full">
                        <EmptyHeader className="gap-0">
                          <EmptyMedia variant="icon">
                            <Bell className="h-10! w-10! bg-gray-200 p-1.5 rounded-full" />
                          </EmptyMedia>
                          <EmptyTitle>No notifications</EmptyTitle>
                          <EmptyDescription>You're all caught up.</EmptyDescription>
                        </EmptyHeader>
                      </Empty>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {notifications.map((n) => (
                        <div key={n.id} className="flex items-start gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-black">
                            {n.icon ?? <Bell className="w-4 h-4" />}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{n.title}</p>
                            <p className="text-xs text-muted-foreground">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t">
                    <Link to="/notifications" className="w-full">
                    <Button size="sm" className="w-full rounded-full bg-blue-800 text-white hover:cursor-pointer">View All</Button>
                    </Link>
                </CardFooter>
                </Card>
            </DropdownMenuContent>
          </DropdownMenu>
  )
}
