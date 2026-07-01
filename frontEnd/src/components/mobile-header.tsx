import { images } from "@/assets/images"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import NotificationBell from "@/components/notification-bell"

export function MobileHeader() {
  return (
    <header className="relative flex h-16 shrink-0 items-center justify-center lg:hidden">
      <div className="absolute left-4 z-10 flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <img src={images.logo} alt="Fleetra Logo" className="h-6" />
      </div>

      <div className="absolute right-4">
        <NotificationBell />
      </div>
    </header>
  )
}