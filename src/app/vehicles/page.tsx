
"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { vehicles as initialVehicles } from "@/lib/data";
import type { Vehicle } from "@/lib/types";
import { Truck, PlusCircle } from "lucide-react";
import { AddVehicleDialog } from "@/components/add-vehicle-dialog";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Active': return 'default';
      case 'In Shop': return 'secondary';
      case 'Out of Service': return 'destructive';
      default: return 'outline';
    }
  };

  const handleAddVehicle = (newVehicle: Omit<Vehicle, 'id'>) => {
    setVehicles(prev => [...prev, { ...newVehicle, id: String(prev.length + 1) }]);
  };

  return (
    <>
      <div className="p-6">
        <PageHeader
          title="Vehicle Management"
          description="View, add, and manage all your fleet vehicles."
          icon={Truck}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Vehicle
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>VIN</TableHead>
                  <TableHead>Make</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Assigned Driver</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vehicles.map((vehicle) => (
                  <TableRow key={vehicle.id}>
                    <TableCell className="font-mono text-xs">{vehicle.vin}</TableCell>
                    <TableCell>{vehicle.make}</TableCell>
                    <TableCell>{vehicle.model}</TableCell>
                    <TableCell>{vehicle.year}</TableCell>
                    <TableCell>{vehicle.assignedDriver}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(vehicle.status) as any}>
                        {vehicle.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <AddVehicleDialog 
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddVehicle={handleAddVehicle}
      />
    </>
  );
}
