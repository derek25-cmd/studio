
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
import type { Vehicle } from "@/lib/types";

interface AddVehicleDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
}

export function AddVehicleDialog({ isOpen, onOpenChange, onAddVehicle }: AddVehicleDialogProps) {
  const [vin, setVin] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number | string>("");
  const [assignedDriver, setAssignedDriver] = useState("");
  const [status, setStatus] = useState<Vehicle['status']>('Active');

  const handleSubmit = () => {
    if (vin && make && model && year && assignedDriver) {
      onAddVehicle({
        vin,
        make,
        model,
        year: Number(year),
        assignedDriver,
        status,
      });
      onOpenChange(false);
      // Reset form
      setVin("");
      setMake("");
      setModel("");
      setYear("");
      setAssignedDriver("");
      setStatus("Active");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Vehicle</DialogTitle>
          <DialogDescription>
            Enter the details of the new vehicle below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="vin" className="text-right">VIN</Label>
            <Input id="vin" value={vin} onChange={(e) => setVin(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="make" className="text-right">Make</Label>
            <Input id="make" value={make} onChange={(e) => setMake(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="model" className="text-right">Model</Label>
            <Input id="model" value={model} onChange={(e) => setModel(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="year" className="text-right">Year</Label>
            <Input id="year" type="number" value={year} onChange={(e) => setYear(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="driver" className="text-right">Assigned Driver</Label>
            <Input id="driver" value={assignedDriver} onChange={(e) => setAssignedDriver(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Status</Label>
            <Select onValueChange={(value: Vehicle['status']) => setStatus(value)} defaultValue={status}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="In Shop">In Shop</SelectItem>
                <SelectItem value="Out of Service">Out of Service</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Save Vehicle</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
