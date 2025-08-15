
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
import { fuelLogs as initialLogs } from "@/lib/data";
import { vehicles } from "@/lib/data";
import type { FuelLog } from "@/lib/types";
import { Fuel, PlusCircle } from "lucide-react";
import { AddFuelLogDialog } from "@/components/add-fuel-log-dialog";

export default function FuelLogsPage() {
  const [logs, setLogs] = useState<FuelLog[]>(initialLogs);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddLog = (newLog: Omit<FuelLog, 'id'>) => {
    setLogs(prev => [...prev, { ...newLog, id: String(prev.length + 1) }]);
  };

  return (
    <>
      <div className="p-6">
        <PageHeader
          title="Fuel Logs"
          description="Log and monitor fuel purchases and consumption."
          icon={Fuel}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Log Fuel
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Volume (L)</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Odometer</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{log.date}</TableCell>
                    <TableCell>{log.vehicle}</TableCell>
                    <TableCell>{log.gallons.toFixed(1)}</TableCell>
                    <TableCell>${log.cost.toFixed(2)}</TableCell>
                    <TableCell>{log.odometer.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <AddFuelLogDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddLog={handleAddLog}
        vehicles={vehicles}
      />
    </>
  );
}
