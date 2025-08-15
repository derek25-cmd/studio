
import type { Vehicle, MaintenanceTask, FuelLog, ComplianceDocument } from './types';

// Approximate bounding box for Tanzania
const TZ_BOUNDS = {
  lat: { min: -11.7, max: -1.0 },
  lng: { min: 29.6, max: 40.5 }
};

const getRandomLocation = () => ({
  lat: Math.random() * (TZ_BOUNDS.lat.max - TZ_BOUNDS.lat.min) + TZ_BOUNDS.lat.min,
  lng: Math.random() * (TZ_BOUNDS.lng.max - TZ_BOUNDS.lng.min) + TZ_BOUNDS.lng.min,
});


export const vehicles: Vehicle[] = [
  { id: '1', vin: '1GBC2D3E4F5G6H7I8', make: 'Ford', model: 'Transit', year: 2021, assignedDriver: 'John Doe', status: 'Active', location: getRandomLocation() },
  { id: '2', vin: '2HBC2D3E4F5G6H7I9', make: 'Mercedes-Benz', model: 'Sprinter', year: 2022, assignedDriver: 'Jane Smith', status: 'In Shop', location: getRandomLocation() },
  { id: '3', vin: '3IBC2D3E4F5G6H7J0', make: 'Chevrolet', model: 'Express', year: 2020, assignedDriver: 'Mike Johnson', status: 'Active', location: getRandomLocation() },
  { id: '4', vin: '4JBC2D3E4F5G6H7K1', make: 'RAM', model: 'ProMaster', year: 2023, assignedDriver: 'Sarah Williams', status: 'Active', location: getRandomLocation() },
  { id: '5', vin: '5KBC2D3E4F5G6H7L2', make: 'Ford', model: 'F-150', year: 2022, assignedDriver: 'Chris Brown', status: 'Out of Service', location: getRandomLocation() },
];

export const maintenanceTasks: MaintenanceTask[] = [
  { id: '1', vehicle: 'Ford Transit', vehicleId: '1', task: 'Oil Change', dueDate: '2024-08-15', status: 'Upcoming' },
  { id: '2', vehicle: 'Mercedes-Benz Sprinter', vehicleId: '2', task: 'Tire Rotation', dueDate: '2024-07-20', status: 'Overdue' },
  { id: '3', vehicle: 'Chevrolet Express', vehicleId: '3', task: 'Brake Inspection', dueDate: '2024-06-30', status: 'Completed' },
  { id: '4', vehicle: 'RAM ProMaster', vehicleId: '4', task: 'Annual Inspection', dueDate: '2024-09-01', status: 'Upcoming' },
];

export const fuelLogs: FuelLog[] = [
  { id: '1', date: '2024-07-28', vehicle: 'Ford Transit', vehicleId: '1', gallons: 20.5, cost: 75.85, odometer: 45123 },
  { id: '2', date: '2024-07-28', vehicle: 'RAM ProMaster', vehicleId: '4', gallons: 25.1, cost: 92.87, odometer: 12567 },
  { id: '3', date: '2024-07-27', vehicle: 'Chevrolet Express', vehicleId: '3', gallons: 18.9, cost: 69.93, odometer: 78432 },
  { id: '4', date: '2024-07-26', vehicle: 'Ford Transit', vehicleId: '1', gallons: 21.0, cost: 77.70, odometer: 44890 },
];

export const complianceDocuments: ComplianceDocument[] = [
    { id: '1', document: 'Insurance Policy', vehicle: 'Ford Transit', vehicleId: '1', expiryDate: '2025-01-31', status: 'Valid' },
    { id: '2', document: 'Registration', vehicle: 'Mercedes-Benz Sprinter', vehicleId: '2', expiryDate: '2024-08-30', status: 'Expiring Soon' },
    { id: '3', document: 'Annual Inspection', vehicle: 'Chevrolet Express', vehicleId: '3', expiryDate: '2024-06-15', status: 'Expired' },
];

export const costData = [
    { month: 'Jan', cost: 4000 },
    { month: 'Feb', cost: 3000 },
    { month: 'Mar', cost: 5000 },
    { month: 'Apr', cost: 4500 },
    { month: 'May', cost: 6000 },
    { month: 'Jun', cost: 5500 },
];
