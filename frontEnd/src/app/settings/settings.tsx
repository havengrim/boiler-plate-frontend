import { AppSidebar } from "@/components/app-sidebar"
import { MobileHeader } from "@/components/mobile-header"

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"


export default function Settings() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MobileHeader />
         <div className="flex flex-1 flex-col gap-4 bg-gray-100 p-4 pt-4 sm:p-6 lg:p-8">
            
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
