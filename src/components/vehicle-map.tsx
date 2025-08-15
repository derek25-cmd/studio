
"use client";

import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { vehicles as allVehicles } from '@/lib/data';

const VehicleMap = () => {
    const Map = useMemo(() => dynamic(
      () => import('@/components/map-component'),
      { 
        loading: () => <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center"><p>Loading Map...</p></div>,
        ssr: false
      }
    ), [])
  
    return (
        <div className="w-full h-full rounded-lg overflow-hidden border">
            <Map vehicles={allVehicles.filter(v => v.status === 'Active')} />
        </div>
    );
};

export { VehicleMap };
