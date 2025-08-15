import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { PageHeader } from "@/components/page-header";
import { vehicles, maintenanceTasks } from "@/lib/data";
import { Truck, Wrench, Fuel, FileText, Tractor, AlertTriangle, CheckCircle2 } from "lucide-react";
import { CostChart } from "@/components/cost-chart";

export default function Dashboard() {
  const needsMaintenanceCount = vehicles.filter(v => v.status === 'In Shop').length;
  const upcomingComplianceCount = maintenanceTasks.filter(t => t.status === 'Upcoming').length;
  const activeVehiclesCount = vehicles.filter(v => v.status === 'Active').length;
  const overdueTasksCount = maintenanceTasks.filter(t => t.status === 'Overdue').length;

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Dashboard"
        description="Here's a quick overview of your fleet's status."
        icon={Tractor}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vehicles</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicles.length}</div>
            <p className="text-xs text-muted-foreground">{activeVehiclesCount} active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{needsMaintenanceCount}</div>
            <p className="text-xs text-muted-foreground">vehicles in shop</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overdueTasksCount}</div>
            <p className="text-xs text-muted-foreground">require immediate attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingComplianceCount}</div>
            <p className="text-xs text-muted-foreground">upcoming renewals</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Operational Cost Trends</CardTitle>
            <CardDescription>Monthly operational costs for the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <CostChart />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Maintenance</CardTitle>
            <CardDescription>Tasks due soon.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Task</TableHead>
                  <TableHead className="text-right">Due</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceTasks.filter(t => t.status === 'Upcoming' || t.status === 'Overdue').slice(0, 5).map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>
                      <div className="font-medium">{task.vehicle}</div>
                      <div className="text-xs text-muted-foreground">{task.vehicleId}</div>
                    </TableCell>
                    <TableCell>{task.task}</TableCell>
                    <TableCell className="text-right">
                       <Badge variant={task.status === 'Overdue' ? 'destructive' : 'secondary'} className="capitalize">
                        {task.dueDate}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
