"use client"

import { type Icon } from "@tabler/icons-react"
import Link from "next/link"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavQuickActions({
  items,
  title,
}: {
  items: {
    name: string
    url: string
    icon: Icon
  }[],
  title?: string
}) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
      <SidebarMenu>
        <div className="grid grid-cols-2 gap-2 px-2 mt-1">
          {items.map((item) => (
            <SidebarMenuItem key={item.name} className="list-none w-full">
              <Link
                href={item.url}
                className="flex flex-col items-center justify-center gap-2 p-3 text-center transition-colors bg-sidebar-accent/50 hover:bg-primary hover:text-primary-foreground border border-sidebar-border rounded-xl"
              >
                <item.icon className="size-5" />
                <span className="text-xs font-medium leading-tight">
                  {item.name.replace("New ", "")}
                </span>
              </Link>
            </SidebarMenuItem>
          ))}
        </div>
      </SidebarMenu>
    </SidebarGroup>
  )
}
