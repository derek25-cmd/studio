'use server';

/**
 * @fileOverview Analyzes fleet data to detect anomalies using AI.
 *
 * - analyzeFleetData - Analyzes fleet data and returns anomaly alerts.
 * - AnalyzeFleetDataInput - The input type for the analyzeFleetData function.
 * - AnalyzeFleetDataOutput - The return type for the analyzeFleetData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFleetDataInputSchema = z.object({
  fuelLogs: z.string().describe('JSON string of fuel log data'),
  maintenanceRecords: z.string().describe('JSON string of maintenance records'),
  vehicleUsageData: z.string().describe('JSON string of vehicle usage data'),
});
export type AnalyzeFleetDataInput = z.infer<typeof AnalyzeFleetDataInputSchema>;

const AnalyzeFleetDataOutputSchema = z.object({
  alerts: z.array(
    z.object({
      type: z.string().describe('Type of anomaly detected'),
      vehicleId: z.string().describe('Vehicle ID associated with the anomaly'),
      description: z.string().describe('Detailed description of the anomaly'),
      severity: z.enum(['high', 'medium', 'low']).describe('Severity of the anomaly'),
    })
  ).describe('List of anomaly alerts'),
});

export type AnalyzeFleetDataOutput = z.infer<typeof AnalyzeFleetDataOutputSchema>;

export async function analyzeFleetData(input: AnalyzeFleetDataInput): Promise<AnalyzeFleetDataOutput> {
  return analyzeFleetDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFleetDataPrompt',
  input: {schema: AnalyzeFleetDataInputSchema},
  output: {schema: AnalyzeFleetDataOutputSchema},
  prompt: `You are an AI assistant specializing in fleet management and data analysis. Your task is to analyze the provided fleet data and detect any anomalies or unusual patterns that may indicate potential issues.

Analyze the following data:

Fuel Logs: {{{fuelLogs}}}
Maintenance Records: {{{maintenanceRecords}}}
Vehicle Usage Data: {{{vehicleUsageData}}}

Based on your analysis, generate a list of anomaly alerts. Each alert should include the type of anomaly, the vehicle ID associated with the anomaly, a detailed description of the anomaly, and the severity of the anomaly (high, medium, or low).

Ensure that the generated alerts are accurate, informative, and actionable for fleet managers to investigate potential issues promptly.

Output format: JSON array of alerts.
`, 
});

const analyzeFleetDataFlow = ai.defineFlow(
  {
    name: 'analyzeFleetDataFlow',
    inputSchema: AnalyzeFleetDataInputSchema,
    outputSchema: AnalyzeFleetDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
