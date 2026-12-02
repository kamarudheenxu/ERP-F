"use client"

import * as React from "react"

import { NavMain } from "@/components/base/nav-main"
import { NavUser } from "@/components/base/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
    LayoutDashboardIcon,
    MegaphoneIcon,
    TrendingUpIcon,
    FolderKanbanIcon,
    PhoneCallIcon,
    CalendarCheckIcon,
    WalletIcon,
    WrenchIcon,
    PackageIcon,
    UsersIcon,
    HandshakeIcon,
    FileChartColumnIcon,
    ListChecksIcon,
} from "lucide-react"

const data = {
    user: {
        name: "Kamarudheen U",
        email: "kamaru@ecotonics.in",
        avatar: "/avatars/shadcn.jpg",
    },
    navGroups: [
        {
            label: "OVERVIEW",
            items: [
                { title: "DASHBOARD", url: "/", icon: <LayoutDashboardIcon /> },
            ],
        },
        {
            label: "BUSINESS",
            items: [
                { title: "MARKETING", url: "/marketing", icon: <MegaphoneIcon /> },
                { title: "SALES", url: "/sales", icon: <TrendingUpIcon /> },
                { title: "PROJECTS", url: "/projects", icon: <FolderKanbanIcon /> },
            ],
        },
        {
            label: "OPERATIONS",
            items: [
                { title: "SERVICE CALLS", url: "/service-calls", icon: <PhoneCallIcon /> },
                { title: "AMC CALENDAR", url: "/amc-calendar", icon: <CalendarCheckIcon /> },
                { title: "SERVICES", url: "/services", icon: <WrenchIcon /> },
                { title: "INVENTORY", url: "/inventory", icon: <PackageIcon /> },
                { title: "TASKS", url: "/tasks", icon: <ListChecksIcon /> },
            ],
        },
        {
            label: "MANAGEMENT",
            items: [
                { title: "ACCOUNTS", url: "/accounts", icon: <WalletIcon /> },
                { title: "CUSTOMERS", url: "/customers", icon: <UsersIcon /> },
                { title: "PARTNERS", url: "/partners", icon: <HandshakeIcon /> },
                { title: "REPORTS", url: "/reports", icon: <FileChartColumnIcon /> },
            ],
        },
    ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="offcanvas" {...props}>
            <SidebarHeader className="h-[70px] justify-center px-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="px-0 hover:bg-transparent" render={<a href="#" />}>
                            <span className="text-xl font-semibold tracking-tight">Ecotonics ERP</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent className="px-2 pb-4">
                <NavMain groups={data.navGroups} />
            </SidebarContent>
            <SidebarFooter className="border-t p-3">
                <NavUser user={data.user} />
            </SidebarFooter>
        </Sidebar>
    )
}