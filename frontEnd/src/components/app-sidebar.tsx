"use client"

import * as React from "react"
import {
  Calendar,
  CarFront,
  ChartPie,
  FileCog,
  LayoutGrid,
  Settings,
  SquarePen,
  UsersRound,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"

import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"


const data = {
  user: {
    name: "ANGELO GUIAO",
    email: "amguiao@dswd.gov.ph",
    avatar: "https://shadcnuikit.com/images/avatars/01.png",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutGrid,
      isActive: true,
    },
    {
      title: "Vehicle Requests",
      url: "/vehicle-request",
      icon: SquarePen,
    },
    {
      title: "Vehicle Management",
      url: "",
      icon: CarFront,
      items: [
        {
          title: "Vehicle Profile",
          url: "/vehicle-management",
        },
        // {
        //   title: "Maintenance Logs",
        //   url: "#",
        // },
        // {
        //   title: "Utilization Report",
        //   url: "#",
        // },
      ],
    },
    {
      title: "Driver Management",
      url: "",
      icon: UsersRound,
      items: [
        {
          title: "Driver Profile",
          url: "/driver-management",
        },
        // {
        //   title: "License Management",
        //   url: "#",
        // },
      ],
    },
    {
      title: "Calendar",
      url: "/calendar-events",
      icon: Calendar,
      
    },
    {
      title: "Reports",
      url: "/reports",
      icon: ChartPie,
    },
    {
      title: "Audit Logs",
      url: "/audit-logs",
      icon: FileCog,
    },
    {
      title: "Access Control",
      url: "/access-control",
      icon: Settings,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    }
  ],

}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              {/* <img
                src={images.logo}
                alt="Fleetra Logo"
                className="max-w-sm h-14 object-contain"
              /> */}
              <div className="flex justify-center w-full font-bold">
                LOGO HERE
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
