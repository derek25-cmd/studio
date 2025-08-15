"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { getAnomalyAlerts } from "./actions";
import { FlaskConical, Loader2, Lightbulb, Zap, ShieldAlert } from "lucide-react";
import type { AnomalyAlert as AnomalyAlertType } from "@/lib/types";

const sampleFuelLogs = JSON.stringify([
  {"vehicleId": "V-101", "date": "2024-07-28", "gallons": 20.5, "cost": 75.85, "odometer": 45123},
  {"vehicleId": "V-102", "date": "2024-07-28", "gallons": 55.1, "cost": 203.87, "odometer": 12567, "notes": "Unusually high consumption"},
  {"vehicleId": "V-103", "date": "2024-07-27", "gallons": 18.9, "cost": 69.93, "odometer": 78432},
], null, 2);

const sampleMaintenanceRecords = JSON.stringify([
  {"vehicleId": "V-101", "date": "2024-07-15", "task": "Oil Change", "cost": 80},
  {"vehicleId": "V-102", "date": "2024-07-20", "task": "Engine Check", "cost": 350, "notes": "Repeated engine fault code P0300"},
  {"vehicleId": "V-103", "date": "2024-06-30", "task": "Brake Inspection", "cost": 120},
], null, 2);

const sampleVehicleUsage = JSON.stringify([
  {"vehicleId": "V-101", "date": "2024-07-28", "distance_miles": 150, "hours_used": 4},
  {"vehicleId": "V-102", "date": "2024-07-28", "distance_miles": 80, "hours_used": 6, "idle_time_hours": 2.5},
  {"vehicleId": "V-103", "date": "2024-07-27", "distance_miles": 220, "hours_used": 5},
], null, 2);

export default function AnomalyDetectionPage() {
  const [fuelLogs, setFuelLogs] = useState(sampleFuelLogs);
  const [maintenanceRecords, setMaintenanceRecords] = useState(sampleMaintenanceRecords);
  const [vehicleUsageData, setVehicleUsageData] = useState(sampleVehicleUsage);
  const [alerts, setAlerts] = useState<AnomalyAlertType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    setIsLoading(true);
    setAlerts([]);

    const result = await getAnomalyAlerts({
      fuelLogs,
      maintenanceRecords,
      vehicleUsageData,
    });

    setIsLoading(false);

    if (result.success && result.data) {
      setAlerts(result.data.alerts);
      if (result.data.alerts.length > 0) {
        toast({
            title: "Analysis Complete",
            description: `Found ${result.data.alerts.length} potential anomalies.`,
        });
      } else {
        toast({
            title: "Analysis Complete",
            description: "No anomalies were detected in the provided data.",
        });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error || "An unknown error occurred.",
      });
    }
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'outline';
    }
  };
  
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <ShieldAlert className="h-5 w-5" />;
      case 'medium': return <Zap className="h-5 w-5" />;
      case 'low': return <Lightbulb className="h-5 w-5" />;
      default: return <ShieldAlert className="h-5 w-5" />;
    }
  };

  return (
    <div className="p-6">
      <PageHeader
        title="AI Anomaly Detection Tool"
        description="Analyze fleet data to detect unusual patterns and potential issues."
        icon={FlaskConical}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Input Data</CardTitle>
            <CardDescription>Provide data in JSON format. You can use the sample data or enter your own.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fuel-logs">Fuel Logs</Label>
              <Textarea id="fuel-logs" value={fuelLogs} onChange={(e) => setFuelLogs(e.target.value)} rows={8} placeholder="Enter fuel logs JSON here..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maintenance-records">Maintenance Records</Label>
              <Textarea id="maintenance-records" value={maintenanceRecords} onChange={(e) => setMaintenanceRecords(e.target.value)} rows={8} placeholder="Enter maintenance records JSON here..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicle-usage">Vehicle Usage Data</Label>
              <Textarea id="vehicle-usage" value={vehicleUsageData} onChange={(e) => setVehicleUsageData(e.target.value)} rows={8} placeholder="Enter vehicle usage JSON here..." />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSubmit} disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze Data"
              )}
            </Button>
          </CardFooter>
        </Card>
        
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>
                    <CardDescription>Potential anomalies detected by the AI will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-96">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="mt-4 text-muted-foreground">Analyzing fleet data...</p>
                    </div>
                    ) : alerts.length > 0 ? (
                    <div className="space-y-4">
                        {alerts.map((alert, index) => (
                        <Alert key={index} variant={alert.severity === 'high' ? 'destructive' : undefined}>
                            <div className="flex items-start gap-4">
                                <div className="pt-0.5 text-inherit">{getSeverityIcon(alert.severity)}</div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <AlertTitle className="text-base">{alert.type}</AlertTitle>
                                        <Badge variant={getSeverityVariant(alert.severity)} className="capitalize">{alert.severity}</Badge>
                                    </div>
                                    <p className="font-mono text-xs text-muted-foreground mb-2">Vehicle ID: {alert.vehicleId}</p>
                                    <AlertDescription>{alert.description}</AlertDescription>
                                </div>
                            </div>
                        </Alert>
                        ))}
                    </div>
                    ) : (
                    <div className="flex flex-col items-center justify-center h-96 text-center border-2 border-dashed rounded-lg bg-card">
                        <FlaskConical className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 font-medium text-foreground">No Anomalies Detected</p>
                        <p className="mt-1 text-sm text-muted-foreground">Run an analysis to see results.</p>
                    </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
