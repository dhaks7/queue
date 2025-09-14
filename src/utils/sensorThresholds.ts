export const SENSOR_THRESHOLDS = {
  temperature: {
    warning: 75, // °C
    critical: 85, // °C
  },
  humidity: {
    warning: 70, // %
    critical: 80, // %
  },
  vibration: {
    warning: 15, // m/s²
    critical: 20, // m/s²
  },
};

export const getSensorStatus = (
  type: 'temperature' | 'humidity' | 'vibration',
  value: number
): 'normal' | 'warning' | 'critical' => {
  const thresholds = SENSOR_THRESHOLDS[type];
  
  if (value >= thresholds.critical) return 'critical';
  if (value >= thresholds.warning) return 'warning';
  return 'normal';
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'critical':
      return 'text-red-600 bg-red-100';
    case 'warning':
      return 'text-orange-600 bg-orange-100';
    case 'damaged':
      return 'text-red-600 bg-red-100';
    case 'operational':
      return 'text-green-600 bg-green-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};