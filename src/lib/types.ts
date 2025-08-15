
export type Vehicle = {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  assignedDriver: string;
  status: 'Active' | 'In Shop' | 'Out of Service';
  location?: {
    lat: number;
    lng: number;
  };
};

export type MaintenanceTask = {
  id: string;
  vehicle: string;
  vehicleId: string;
  task: string;
  dueDate: string;
  status: 'Upcoming' | 'Overdue' | 'Completed';
};

export type FuelLog = {
  id: string;
  date: string;
  vehicle: string;
  vehicleId: string;
  gallons: number;
  cost: number;
  odometer: number;
};

export type ComplianceDocument = {
  id: string;
  document: string;
  vehicle: string;
  vehicleId: string;
  expiryDate: string;
  status: 'Valid' | 'Expiring Soon' | 'Expired';
};

export type AnomalyAlert = {
    type: string;
    vehicleId: string;
    description: string;
    severity: 'high' | 'medium' | 'low';
};
