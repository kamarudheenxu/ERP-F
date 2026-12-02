"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavMain({ groups }: {
    groups: {
        label: string
        items: {
            title: string
            url: string
            icon?: React.ReactNode
        }[]
    }[]
}) {
    const pathname = usePathname()

    const isActive = (url: string) => {
        if (url === "/") return pathname === "/"
        return pathname === url || pathname.startsWith(url + "/")
    }

    return (
        <>
            {groups.map((group) => (
                <SidebarGroup key={group.label} className="py-1">
                    <SidebarGroupLabel className="px-3 text-xs font-medium uppercase tracking-wider">
                        {group.label}
                    </SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-1">
                            {group.items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        tooltip={item.title}
                                        isActive={isActive(item.url)}
                                        render={<Link href={item.url} />}
                                        className="h-10 gap-3 px-3 text-sm font-medium [&_svg]:size-5! data-[active=true]:bg-black data-[active=true]:text-white data-[active=true]:hover:bg-black/90 data-[active=true]:hover:text-white"
                                    >
                                        {item.icon}
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            ))}
        </>
    )
}