
"use client";

import { PageHeader } from "@/components/page-header";
import { Map } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo } from "react";

export default function LiveMapPage() {
  // By using useMemo, we ensure that the dynamically imported component is
  // not re-created on every render, which is the key to preventing the
  // "Map container is already initialized" error with Next.js Fast Refresh.
  const VehicleMap = useMemo(() => dynamic(
    () => import('@/components/vehicle-map').then(mod => mod.VehicleMap),
    { 
      loading: () => <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center"><p>Loading Map...</p></div>,
      ssr: false 
    }
  ), []);

  return (
    <div className="flex flex-col h-screen">
      <div className="p-6">
        <PageHeader
          title="Live Vehicle Map"
          description="Real-time GPS tracking of all active vehicles in Tanzania."
          icon={Map}
        />
      </div>
      <div className="flex-1 px-6 pb-6 -mt-4">
        <VehicleMap />
      </div>
    </div>
  );
}
