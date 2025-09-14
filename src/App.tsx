import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import { StudentInterface } from './components/StudentInterface';
import { StaffDashboard } from './components/StaffDashboard';
import { ViewToggle } from './components/ViewToggle';

function AppContent() {
  const { state } = useApp();

  return (
    <div className="relative">
      <ViewToggle />
      {state.currentView === 'student' ? <StudentInterface /> : <StaffDashboard />}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;