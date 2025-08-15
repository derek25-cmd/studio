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
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vehicles", label: "Vehicles", icon: Truck },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/fuel-logs", label: "Fuel Logs", icon: Fuel },
  { href: "/compliance", label: "Compliance", icon: FileText },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/tools/anomaly-detection", label: "AI Anomaly Tool", icon: FlaskConical },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r" collapsible="icon">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2.5">
            <Tractor className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg text-primary group-data-[collapsible=icon]:hidden">FleetVision</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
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
    </Sidebar>
  );
}
