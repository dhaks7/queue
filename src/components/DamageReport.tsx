import React from 'react';
import { TrendingDown, DollarSign, Clock, Wrench } from 'lucide-react';
import { DamageRecord } from '../types/factory';
import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

interface DamageReportProps {
  damageRecords: DamageRecord[];
}

const DamageReport: React.FC<DamageReportProps> = ({ damageRecords }) => {
  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  
  const currentMonthDamages = damageRecords.filter(record =>
    isWithinInterval(record.timestamp, { start: monthStart, end: monthEnd })
  );
  
  const totalCost = currentMonthDamages.reduce((sum, record) => sum + record.repairCost, 0);
  const totalDowntime = currentMonthDamages.reduce((sum, record) => sum + record.downtime, 0);
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <TrendingDown className="h-5 w-5 mr-2 text-red-500" />
          Monthly Damage Report
        </h2>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center">
              <Wrench className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-red-600">Damaged Machines</p>
                <p className="text-2xl font-bold text-red-900">{currentMonthDamages.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-orange-50 rounded-lg p-4">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-orange-600">Repair Costs</p>
                <p className="text-2xl font-bold text-orange-900">${totalCost.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-blue-600">Total Downtime</p>
                <p className="text-2xl font-bold text-blue-900">{totalDowntime}h</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-md font-semibold text-gray-900">Recent Damage Records</h3>
          
          {currentMonthDamages.length === 0 ? (
            <p className="text-gray-600 text-center py-4">No damage records for this month</p>
          ) : (
            <div className="space-y-3">
              {currentMonthDamages.map(record => (
                <div key={record.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900">{record.machineName}</h4>
                      <p className="text-sm text-gray-600">{record.damageType}</p>
                      <p className="text-xs text-gray-500">
                        {format(record.timestamp, 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ${record.repairCost.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-600">{record.downtime}h downtime</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DamageReport;