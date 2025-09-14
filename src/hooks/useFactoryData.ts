import { useState, useEffect } from 'react';
import { SensorData, Machine, Alert, DamageRecord } from '../types/factory';
import { SENSOR_THRESHOLDS, getSensorStatus } from '../utils/sensorThresholds';

// Generate mock sensor data
const generateSensorData = (machineId: string): SensorData => ({
  id: `sensor-${Date.now()}-${Math.random()}`,
  machineId,
  timestamp: new Date(),
  temperature: Math.round((Math.random() * 40 + 60) * 10) / 10, // 60-100°C
  humidity: Math.round((Math.random() * 30 + 45) * 10) / 10, // 45-75%
  vibration: Math.round((Math.random() * 15 + 5) * 10) / 10, // 5-20 m/s²
});

const mockMachines: Machine[] = [
  {
    id: 'machine-1',
    name: 'Welding Station A1',
    type: 'MIG Welder',
    status: 'operational',
    lastMaintenance: new Date('2024-11-15'),
    totalRuntime: 2847,
  },
  {
    id: 'machine-2',
    name: 'Welding Station B2',
    type: 'TIG Welder',
    status: 'warning',
    lastMaintenance: new Date('2024-11-10'),
    totalRuntime: 3156,
  },
  {
    id: 'machine-3',
    name: 'Welding Station C3',
    type: 'Arc Welder',
    status: 'operational',
    lastMaintenance: new Date('2024-11-20'),
    totalRuntime: 1923,
  },
  {
    id: 'machine-4',
    name: 'Welding Station D4',
    type: 'MIG Welder',
    status: 'critical',
    lastMaintenance: new Date('2024-11-05'),
    totalRuntime: 4231,
  },
];

const mockDamageRecords: DamageRecord[] = [
  {
    id: 'damage-1',
    machineId: 'machine-2',
    machineName: 'Welding Station B2',
    damageType: 'Overheating',
    timestamp: new Date('2024-12-01'),
    repairCost: 1200,
    downtime: 8,
  },
  {
    id: 'damage-2',
    machineId: 'machine-4',
    machineName: 'Welding Station D4',
    damageType: 'Vibration Motor Failure',
    timestamp: new Date('2024-11-28'),
    repairCost: 850,
    downtime: 12,
  },
  {
    id: 'damage-3',
    machineId: 'machine-1',
    machineName: 'Welding Station A1',
    damageType: 'Humidity Sensor Malfunction',
    timestamp: new Date('2024-11-25'),
    repairCost: 450,
    downtime: 4,
  },
];

export const useFactoryData = () => {
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [machines, setMachines] = useState<Machine[]>(mockMachines);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [damageRecords] = useState<DamageRecord[]>(mockDamageRecords);
  const [isMonitoring, setIsMonitoring] = useState(true);

  // Generate historical sensor data
  useEffect(() => {
    const historicalData: SensorData[] = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      machines.forEach(machine => {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000); // Last 24 hours
        historicalData.push({
          ...generateSensorData(machine.id),
          timestamp,
        });
      });
    }
    
    setSensorData(historicalData);
  }, [machines]);

  // Real-time data simulation
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const newData: SensorData[] = [];
      const newAlerts: Alert[] = [];
      
      machines.forEach(machine => {
        const data = generateSensorData(machine.id);
        newData.push(data);
        
        // Check for alerts
        Object.entries({
          temperature: data.temperature,
          humidity: data.humidity,
          vibration: data.vibration,
        }).forEach(([type, value]) => {
          const status = getSensorStatus(type as keyof typeof SENSOR_THRESHOLDS, value);
          
          if (status !== 'normal') {
            const alert: Alert = {
              id: `alert-${Date.now()}-${Math.random()}`,
              machineId: machine.id,
              machineName: machine.name,
              type: type as 'temperature' | 'humidity' | 'vibration',
              value,
              threshold: SENSOR_THRESHOLDS[type as keyof typeof SENSOR_THRESHOLDS][status as 'warning' | 'critical'],
              timestamp: new Date(),
              severity: status as 'warning' | 'critical',
              acknowledged: false,
            };
            
            newAlerts.push(alert);
            
            // Play alert sound
            if (status === 'critical') {
              try {
                const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZmt0IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEhBTmIzPLNeyP8');
                audio.play().catch(() => {
                  // Fallback for browsers that don't allow autoplay
                  console.log('Alert sound blocked by browser');
                });
              } catch (error) {
                console.log('Could not play alert sound:', error);
              }
            }
          }
        });
      });
      
      setSensorData(prev => [...prev.slice(-100), ...newData]); // Keep last 100 readings
      setAlerts(prev => [...prev.slice(-20), ...newAlerts]); // Keep last 20 alerts
      
      // Update machine statuses based on latest data
      setMachines(prevMachines =>
        prevMachines.map(machine => {
          const machineData = newData.find(d => d.machineId === machine.id);
          if (!machineData) return machine;
          
          const tempStatus = getSensorStatus('temperature', machineData.temperature);
          const humidityStatus = getSensorStatus('humidity', machineData.humidity);
          const vibrationStatus = getSensorStatus('vibration', machineData.vibration);
          
          const statuses = [tempStatus, humidityStatus, vibrationStatus];
          const overallStatus = statuses.includes('critical') 
            ? 'critical' 
            : statuses.includes('warning') 
            ? 'warning' 
            : 'operational';
          
          return { ...machine, status: overallStatus };
        })
      );
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isMonitoring, machines]);

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const toggleMonitoring = () => {
    setIsMonitoring(prev => !prev);
  };

  return {
    sensorData,
    machines,
    alerts,
    damageRecords,
    isMonitoring,
    acknowledgeAlert,
    toggleMonitoring,
  };
};