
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
import { maintenanceTasks as initialTasks } from "@/lib/data";
import { vehicles } from "@/lib/data";
import type { MaintenanceTask } from "@/lib/types";
import { Wrench, PlusCircle } from "lucide-react";
import { AddMaintenanceDialog } from "@/components/add-maintenance-dialog";

export default function MaintenancePage() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>(initialTasks);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Upcoming': return 'default';
      case 'Overdue': return 'destructive';
      case 'Completed': return 'secondary';
      default: return 'outline';
    }
  };

  const handleAddTask = (newTask: Omit<MaintenanceTask, 'id'>) => {
    setTasks(prev => [...prev, { ...newTask, id: String(prev.length + 1) }]);
  };

  return (
    <>
      <div className="p-6">
        <PageHeader
          title="Maintenance"
          description="Track and manage all vehicle maintenance tasks."
          icon={Wrench}
        >
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </PageHeader>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>{task.vehicle}</TableCell>
                    <TableCell>{task.task}</TableCell>
                    <TableCell>{task.dueDate}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(task.status) as any}>
                        {task.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <AddMaintenanceDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddTask={handleAddTask}
        vehicles={vehicles}
      />
    </>
  );
}
