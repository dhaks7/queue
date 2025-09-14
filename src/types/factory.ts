export interface SensorData {
  id: string;
  machineId: string;
  timestamp: Date;
  temperature: number;
  humidity: number;
  vibration: number;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  status: 'operational' | 'warning' | 'critical' | 'damaged';
  lastMaintenance: Date;
  totalRuntime: number;
}

export interface Alert {
  id: string;
  machineId: string;
  machineName: string;
  type: 'temperature' | 'humidity' | 'vibration';
  value: number;
  threshold: number;
  timestamp: Date;
  severity: 'warning' | 'critical';
  acknowledged: boolean;
}

export interface DamageRecord {
  id: string;
  machineId: string;
  machineName: string;
  damageType: string;
  timestamp: Date;
  repairCost: number;
  downtime: number; // in hours
}