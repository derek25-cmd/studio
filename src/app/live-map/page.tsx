
"use client";

import { PageHeader } from "@/components/page-header";
import { Map } from "lucide-react";
import { VehicleMap } from "@/components/vehicle-map";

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
        <VehicleMap />
      </div>
    </div>
  );
}
