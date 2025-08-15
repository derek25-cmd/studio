"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Truck, 
  Wrench, 
  Fuel, 
  FileText, 
  BarChart3,
  FlaskConical,
  Tractor,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vehicles", label: "Vehicles", icon: Truck },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/fuel-logs", label: "Fuel Logs", icon: Fuel },
  { href: "/compliance", label: "Compliance", icon: FileText },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

const toolsMenuItems = [
    { href: "/tools/anomaly-detection", label: "Anomaly Detection", icon: FlaskConical },
]

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  }

  return (
    <Sidebar className="border-r" collapsible="icon">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2.5">
            <Tractor className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg text-foreground group-data-[collapsible=icon]:hidden">FleetVision</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        
        <SidebarSeparator />

        <SidebarMenu>
          {toolsMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Upgrade to Pro</CardTitle>
                <CardDescription>Unlock all features and get unlimited access to our support team.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button size="sm" className="w-full">Upgrade</Button>
            </CardContent>
        </Card>
      </SidebarFooter>
    </Sidebar>
  );
}

// Dummy components to avoid errors
function Card({children}: {children: React.ReactNode}) {
    return <div className="p-2 bg-card-foreground/5 rounded-lg border border-border">{children}</div>
}
function CardHeader({children}: {children: React.ReactNode}) {
    return <div className="flex flex-col space-y-1 p-2">{children}</div>
}
function CardTitle({children}: {children: React.ReactNode}) {
    return <h3 className="font-semibold text-sm text-card-foreground">{children}</h3>
}
function CardDescription({children}: {children: React.ReactNode}) {
    return <p className="text-xs text-muted-foreground">{children}</p>
}
function CardContent({children}: {children: React.ReactNode}) {
    return <div className="p-2 pt-0">{children}</div>
}
