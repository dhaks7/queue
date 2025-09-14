import React from 'react';
import { Factory, Play, Pause, AlertTriangle } from 'lucide-react';

interface DashboardHeaderProps {
  isMonitoring: boolean;
  onToggleMonitoring: () => void;
  activeAlerts: number;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  isMonitoring,
  onToggleMonitoring,
  activeAlerts,
}) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Factory className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">Smart Factory Assistant</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {activeAlerts > 0 && (
              <div className="flex items-center space-x-2 bg-red-100 text-red-800 px-3 py-1 rounded-full">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm font-medium">{activeAlerts} Active Alerts</span>
              </div>
            )}
            
            <button
              onClick={onToggleMonitoring}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isMonitoring
                  ? 'bg-green-100 text-green-800 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {isMonitoring ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Monitoring Active</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Start Monitoring</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;