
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
import type { ComplianceDocument, Vehicle } from "@/lib/types";

interface AddComplianceDocDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddDocument: (doc: Omit<ComplianceDocument, 'id'>) => void;
  vehicles: Vehicle[];
}

export function AddComplianceDocDialog({ isOpen, onOpenChange, onAddDocument, vehicles }: AddComplianceDocDialogProps) {
  const [vehicleId, setVehicleId] = useState("");
  const [document, setDocument] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [status, setStatus] = useState<ComplianceDocument['status']>('Valid');

  const handleSubmit = () => {
    const selectedVehicle = vehicles.find(v => v.id === vehicleId);
    if (selectedVehicle && document && expiryDate) {
      onAddDocument({
        vehicle: `${selectedVehicle.make} ${selectedVehicle.model}`,
        vehicleId,
        document,
        expiryDate,
        status,
      });
      onOpenChange(false);
      // Reset form
      setVehicleId("");
      setDocument("");
      setExpiryDate("");
      setStatus("Valid");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Compliance Document</DialogTitle>
          <DialogDescription>
            Enter the details for the new compliance document.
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
            <Label htmlFor="document" className="text-right">Document</Label>
            <Input id="document" value={document} onChange={(e) => setDocument(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="expiry-date" className="text-right">Expiry Date</Label>
            <Input id="expiry-date" type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Status</Label>
            <Select onValueChange={(value: ComplianceDocument['status']) => setStatus(value)} defaultValue={status}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Valid">Valid</SelectItem>
                <SelectItem value="Expiring Soon">Expiring Soon</SelectItem>
                <SelectItem value="Expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSubmit}>Save Document</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
