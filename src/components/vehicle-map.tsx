
"use client";

import React, { useState, useEffect } from 'react';
import { vehicles as allVehicles } from '@/lib/data';

const VehicleMap = () => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center"><p>Loading Map...</p></div>;
    }

    const MapComponent = React.lazy(() => import('@/components/map-component'));

    return (
        <div className="w-full h-full rounded-lg overflow-hidden border">
            <React.Suspense fallback={<div className="w-full h-full bg-muted rounded-lg flex items-center justify-center"><p>Loading Map...</p></div>}>
                <MapComponent vehicles={allVehicles.filter(v => v.status === 'Active')} />
            </React.Suspense>
        </div>
    );
};

export { VehicleMap };
