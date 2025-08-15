"use client";

import { PageHeader } from "@/components/page-header";
import { Map } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo } from "react";

// The dynamic import is defined outside of the component render cycle.
// This is the key to preventing re-initialization on fast refresh.
// We also ensure SSR is off for this component.
const VehicleMap = dynamic(
  () => import('@/components/vehicle-map').then(mod => mod.VehicleMap),
  { 
    loading: () => <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center"><p>Loading Map...</p></div>,
    ssr: false 
  }
);

export default function LiveMapPage() {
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
        {/* We use a key to force a full re-mount if needed, but the primary fix is the dynamic import */}
        <VehicleMap key={Date.now()} />
      </div>
    </div>
  );
}
