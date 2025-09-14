import React from 'react';
import { Settings, Clock, AlertCircle } from 'lucide-react';
import { Machine } from '../types/factory';
import { getStatusColor } from '../utils/sensorThresholds';
import { formatDistanceToNow } from 'date-fns';

interface MachineStatusCardProps {
  machine: Machine;
}

const MachineStatusCard: React.FC<MachineStatusCardProps> = ({ machine }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Settings className="h-6 w-6 text-gray-600" />
          <div>
            <h3 className="font-semibold text-gray-900">{machine.name}</h3>
            <p className="text-sm text-gray-600">{machine.type}</p>
          </div>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(machine.status)}`}>
          {machine.status.toUpperCase()}
        </span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Runtime</span>
          <span className="font-medium">{machine.totalRuntime}h</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            Last Maintenance
          </span>
          <span className="text-sm font-medium">
            {formatDistanceToNow(machine.lastMaintenance)} ago
          </span>
        </div>
        
        {machine.status !== 'operational' && (
          <div className="flex items-center space-x-2 mt-4 p-3 bg-yellow-50 rounded-lg">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <span className="text-sm text-yellow-800">
              {machine.status === 'critical' ? 'Immediate attention required' : 'Monitor closely'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MachineStatusCard;