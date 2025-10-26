import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import DashboardPage from './components/DashboardPage';
import NetWorthTracker from './components/NetWorthTracker';
import DataImport from './components/DataImport';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'networth':
        return <NetWorthTracker />;
      case 'import':
        return <DataImport />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      <div className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
