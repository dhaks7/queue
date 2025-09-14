import React from 'react';
import { Thermometer, Droplets, Zap } from 'lucide-react';
import { getSensorStatus, SENSOR_THRESHOLDS } from '../utils/sensorThresholds';

interface SensorCardProps {
  type: 'temperature' | 'humidity' | 'vibration';
  value: number;
  unit: string;
  machineName: string;
}

const SensorCard: React.FC<SensorCardProps> = ({ type, value, unit, machineName }) => {
  const status = getSensorStatus(type, value);
  const threshold = SENSOR_THRESHOLDS[type];
  
  const getIcon = () => {
    switch (type) {
      case 'temperature':
        return <Thermometer className="h-6 w-6" />;
      case 'humidity':
        return <Droplets className="h-6 w-6" />;
      case 'vibration':
        return <Zap className="h-6 w-6" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'critical':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      default:
        return 'bg-green-50 border-green-200 text-green-800';
    }
  };

  const getProgressColor = () => {
    switch (status) {
      case 'critical':
        return 'bg-red-500';
      case 'warning':
        return 'bg-orange-500';
      default:
        return 'bg-green-500';
    }
  };

  const progressPercentage = Math.min((value / threshold.critical) * 100, 100);

  return (
    <div className={`rounded-lg border-2 p-4 transition-all duration-300 ${getStatusColor()}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {getIcon()}
          <span className="font-medium capitalize">{type}</span>
        </div>
        <span className="text-xs text-gray-600">{machineName}</span>
      </div>
      
      <div className="mb-3">
        <div className="text-2xl font-bold">{value}{unit}</div>
        <div className="text-sm text-gray-600">
          Warning: {threshold.warning}{unit} | Critical: {threshold.critical}{unit}
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      {status !== 'normal' && (
        <div className="mt-2 text-sm font-medium animate-pulse">
          {status === 'critical' ? 'CRITICAL ALERT' : 'WARNING'}
        </div>
      )}
    </div>
  );
};

export default SensorCard;