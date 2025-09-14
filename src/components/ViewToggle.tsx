import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Users, Shield } from 'lucide-react';

export const ViewToggle: React.FC = () => {
  const { state, setView } = useApp();

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-white rounded-lg shadow-lg p-2 flex">
        <button
          onClick={() => setView('student')}
          className={`flex items-center px-3 py-2 rounded-md transition-colors ${
            state.currentView === 'student'
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Users size={16} className="mr-2" />
          Student
        </button>
        <button
          onClick={() => setView('staff')}
          className={`flex items-center px-3 py-2 rounded-md transition-colors ${
            state.currentView === 'staff'
              ? 'bg-blue-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Shield size={16} className="mr-2" />
          Staff
        </button>
      </div>
    </div>
  );
};