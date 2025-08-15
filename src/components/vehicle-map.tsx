
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { vehicles as allVehicles } from '@/lib/data';

// Fix for default icon issue with Leaflet and Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const VehicleMap = () => {
    const activeVehicles = allVehicles.filter(v => v.status === 'Active' && v.location);
    const tanzaniaCenter: L.LatLngExpression = [-6.369028, 34.888822];
    const mapRef = useRef<L.Map | null>(null);

    // This callback is the key to the fix. It sets the map instance on the ref,
    // which persists across hot-reloads.
    const whenCreated = (map: L.Map) => {
        mapRef.current = map;
    };
    
    return (
        <div className="w-full h-full rounded-lg overflow-hidden border">
            <MapContainer
                center={tanzaniaCenter}
                zoom={6}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
                whenCreated={whenCreated} // Use the whenCreated callback
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {activeVehicles.map(vehicle => vehicle.location && (
                    <Marker key={vehicle.id} position={[vehicle.location.lat, vehicle.location.lng]}>
                        <Popup>
                            <b>{vehicle.make} {vehicle.model}</b><br />
                            Driver: {vehicle.assignedDriver}<br />
                            Status: {vehicle.status}
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export { VehicleMap };
