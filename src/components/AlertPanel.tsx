import React from 'react';
import { AlertTriangle, CheckCircle, X } from 'lucide-react';
import { Alert } from '../types/factory';
import { format } from 'date-fns';

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge: (alertId: string) => void;
}

const AlertPanel: React.FC<AlertPanelProps> = ({ alerts, onAcknowledge }) => {
  const activeAlerts = alerts.filter(alert => !alert.acknowledged);
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
          Active Alerts ({activeAlerts.length})
        </h2>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {activeAlerts.length === 0 ? (
          <div className="p-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
            <p className="text-gray-600">No active alerts</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {activeAlerts.map(alert => (
              <div key={alert.id} className={`p-4 ${alert.severity === 'critical' ? 'bg-red-50' : 'bg-orange-50'}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        alert.severity === 'critical' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {alert.machineName}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-700 mb-1">
                      {alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} threshold exceeded
                    </p>
                    
                    <p className="text-sm text-gray-600">
                      Value: <span className="font-medium">{alert.value}</span> | 
                      Threshold: <span className="font-medium">{alert.threshold}</span>
                    </p>
                    
                    <p className="text-xs text-gray-500 mt-1">
                      {format(alert.timestamp, 'MMM dd, yyyy HH:mm:ss')}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => onAcknowledge(alert.id)}
                    className="ml-4 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Acknowledge alert"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertPanel;