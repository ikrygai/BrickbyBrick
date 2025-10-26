import React from 'react';
import './Sidebar.css';

function Sidebar({ currentPage, setCurrentPage, isCollapsed, setIsCollapsed }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'networth', label: 'Net Worth', icon: '💰' },
    { id: 'import', label: 'Import Data', icon: '📥' },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h1 className="sidebar-logo">
          {isCollapsed ? '🧱' : '🧱 BrickByBrick'}
        </h1>
        <button
          className="collapse-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Expand' : 'Collapse'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => setCurrentPage(item.id)}
            title={isCollapsed ? item.label : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            {!isCollapsed && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="version-text">
          {isCollapsed ? 'v0.1' : 'Version 0.1.0'}
        </p>
      </div>
    </div>
  );
}

export default Sidebar;
