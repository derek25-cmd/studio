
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

    // This state prevents the map from rendering on the server.
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    // This is the core of the fix. We use a ref to hold the map instance.
    // The MapContainer is only rendered once the component has mounted on the client.
    const mapRef = useRef<L.Map | null>(null);

    return (
        <div className="w-full h-full rounded-lg overflow-hidden border">
            {isClient && (
                <MapContainer
                    center={tanzaniaCenter}
                    zoom={6}
                    scrollWheelZoom={true}
                    style={{ height: '100%', width: '100%' }}
                    whenCreated={map => { mapRef.current = map; }}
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
            )}
        </div>
    );
};

export { VehicleMap };
