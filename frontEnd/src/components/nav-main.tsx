import { ChevronRight, type LucideIcon } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  // SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { pathname } = useLocation()

  function isPathActive(targetPath: string) {
    if (!targetPath || targetPath === "#") return false
    return pathname === targetPath || pathname.startsWith(`${targetPath}/`)
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const hasChildren = Boolean(item.items?.length)
          const isChildActive = Boolean(item.items?.some((subItem) => isPathActive(subItem.url)))
          const isOwnActive = isPathActive(item.url) && !isChildActive
          const isItemActive = isOwnActive || isChildActive
          const defaultOpen = isItemActive || item.isActive

          return (
          <Collapsible key={item.title} asChild defaultOpen={defaultOpen}>
            <SidebarMenuItem>
              {hasChildren ? (
                <>
                    <CollapsibleTrigger asChild>
                    <SidebarMenuButton asChild tooltip={item.title} isActive={isOwnActive}>
                      <button type="button" className="flex items-center justify-between w-full transform-gpu transition-transform duration-200 ease-in-out data-[state=open]:[&>span:last-child>svg]:rotate-90">
                        <div className="flex items-center gap-2">
                          <span className="w-5 shrink-0 flex items-center justify-center">
                            <item.icon className="h-4 w-4" />
                          </span>
                          <span className="flex-1 truncate">{item.title}</span>
                        </div>
                        <span className="w-5 shrink-0 flex items-center justify-center">
                          <ChevronRight className="h-4 w-4 transform rotate-0" />
                        </span>
                      </button>
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild isActive={isPathActive(subItem.url)}>
                            <NavLink to={subItem.url}>
                              <span>{subItem.title}</span>
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </>
              ) : (
                <SidebarMenuButton asChild tooltip={item.title} isActive={isItemActive}>
                  <NavLink to={item.url} className="flex items-center gap-2 w-full">
                    <span className="w-5 shrink-0 flex items-center justify-center">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 truncate">{item.title}</span>
                  </NavLink>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          </Collapsible>
        )})}
      </SidebarMenu>
    </SidebarGroup>
  )
}
