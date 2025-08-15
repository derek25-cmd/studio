
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FuelLog, Vehicle } from "@/lib/types";

interface AddFuelLogDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddLog: (log: Omit<FuelLog, 'id'>) => void;
  vehicles: Vehicle[];
}

export function AddFuelLogDialog({ isOpen, onOpenChange, onAddLog, vehicles }: AddFuelLogDialogProps) {
  const [vehicleId, setVehicleId] = useState("");
  const [date, setDate] = useState("");
  const [gallons, setGallons] = useState<number | string>("");
  const [cost, setCost] = useState<number | string>("");
  const [odometer, setOdometer] = useState<number | string>("");

  const handleSubmit = () => {
    const selectedVehicle = vehicles.find(v => v.id === vehicleId);
    if (selectedVehicle && date && gallons && cost && odometer) {
      onAddLog({
        vehicle: `${selectedVehicle.make} ${selectedVehicle.model}`,
        vehicleId,
        date,
        gallons: Number(gallons),
        cost: Number(cost),
        odometer: Number(odometer),
      });
      onOpenChange(false);
      // Reset form
      setVehicleId("");
      setDate("");
      setGallons("");
      setCost("");
      setOdometer("");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Log Fuel Purchase</DialogTitle>
          <DialogDescription>
            Enter the details for the new fuel log.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="vehicle" className="text-right">Vehicle</Label>
            <Select onValueChange={setVehicleId} value={vehicleId}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select a vehicle" />
              </SelectTrigger>
              <SelectContent>
                {vehicles.map(v => (
                  <SelectItem key={v.id} value={v.id}>{v.make} {v.model} ({v.vin.slice(-6)})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Date</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="gallons" className="text-right">Volume (L)</Label>
            <Input id="gallons" type="number" value={gallons} onChange={(e) => setGallons(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="cost" className="text-right">Total Cost</Label>
            <Input id="cost" type="number" value={cost} onChange={(e) => setCost(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="odometer" className="text-right">Odometer</Label>
            <Input id="odometer" type="number" value={odometer} onChange={(e) => setOdometer(e.target.value)} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Save Log</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
