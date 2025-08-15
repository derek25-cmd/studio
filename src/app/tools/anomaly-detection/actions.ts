"use server";

import { analyzeFleetData, type AnalyzeFleetDataInput, type AnalyzeFleetDataOutput } from "@/ai/flows/analyze-fleet-data";
import { z } from "zod";

const ActionInputSchema = z.object({
  fuelLogs: z.string().min(1, { message: "Fuel logs cannot be empty." }),
  maintenanceRecords: z.string().min(1, { message: "Maintenance records cannot be empty." }),
  vehicleUsageData: z.string().min(1, { message: "Vehicle usage data cannot be empty." }),
});

export async function getAnomalyAlerts(
  input: AnalyzeFleetDataInput
): Promise<{ success: boolean; data: AnalyzeFleetDataOutput | null; error: string | null }> {
  const parsed = ActionInputSchema.safeParse(input);

  if (!parsed.success) {
    const errorMessage = parsed.error.errors.map(e => e.message).join(' ');
    return { success: false, data: null, error: errorMessage };
  }
  
  try {
    // Basic JSON validation
    JSON.parse(parsed.data.fuelLogs);
    JSON.parse(parsed.data.maintenanceRecords);
    JSON.parse(parsed.data.vehicleUsageData);
  } catch (e) {
    return { success: false, data: null, error: "Invalid JSON format in one of the fields." };
  }

  try {
    const output = await analyzeFleetData(parsed.data);
    return { success: true, data: output, error: null };
  } catch (e: any) {
    console.error("Error analyzing fleet data:", e);
    return { success: false, data: null, error: e.message || "An unexpected error occurred while analyzing data." };
  }
}
