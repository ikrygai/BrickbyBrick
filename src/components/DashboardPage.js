import React, { useState, useEffect } from 'react';
import './DashboardPage.css';

function DashboardPage() {
  const [accounts, setAccounts] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    cash: 0,
    investment: 0,
    retirement: 0,
    house: 0,
    accountCount: 0,
  });

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = () => {
    const stored = localStorage.getItem('brickbybrick-accounts');
    if (stored) {
      const parsedAccounts = JSON.parse(stored);
      setAccounts(parsedAccounts);
      calculateStats(parsedAccounts);
    }
  };

  const calculateStats = (accountsList) => {
    const totals = {
      total: 0,
      cash: 0,
      investment: 0,
      retirement: 0,
      house: 0,
      accountCount: accountsList.length,
    };

    accountsList.forEach((account) => {
      const amount = parseFloat(account.amount) || 0;
      totals.total += amount;

      switch (account.accountType?.toLowerCase()) {
        case 'cash':
          totals.cash += amount;
          break;
        case 'investment':
          totals.investment += amount;
          break;
        case 'retirement':
          totals.retirement += amount;
          break;
        case 'house':
          totals.house += amount;
          break;
        default:
          break;
      }
    });

    setStats(totals);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getLatestMonth = () => {
    if (accounts.length === 0) return 'No data';

    // Get the most recent entry
    const sorted = [...accounts].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });

    if (sorted[0]) {
      return `${sorted[0].month} ${sorted[0].year}`;
    }
    return 'No data';
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview at a glance</p>
        </div>
        <div className="latest-update">
          <span className="update-label">Latest Update:</span>
          <span className="update-value">{getLatestMonth()}</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card total-networth">
          <div className="stat-icon">💎</div>
          <div className="stat-content">
            <p className="stat-label">Total Net Worth</p>
            <h2 className="stat-value">{formatCurrency(stats.total)}</h2>
            <p className="stat-meta">{stats.accountCount} accounts</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💵</div>
          <div className="stat-content">
            <p className="stat-label">Cash</p>
            <h3 className="stat-value">{formatCurrency(stats.cash)}</h3>
            <p className="stat-meta">
              {stats.total > 0
                ? `${((stats.cash / stats.total) * 100).toFixed(1)}%`
                : '0%'}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <p className="stat-label">Investment</p>
            <h3 className="stat-value">{formatCurrency(stats.investment)}</h3>
            <p className="stat-meta">
              {stats.total > 0
                ? `${((stats.investment / stats.total) * 100).toFixed(1)}%`
                : '0%'}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏦</div>
          <div className="stat-content">
            <p className="stat-label">Retirement</p>
            <h3 className="stat-value">{formatCurrency(stats.retirement)}</h3>
            <p className="stat-meta">
              {stats.total > 0
                ? `${((stats.retirement / stats.total) * 100).toFixed(1)}%`
                : '0%'}
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏠</div>
          <div className="stat-content">
            <p className="stat-label">House</p>
            <h3 className="stat-value">{formatCurrency(stats.house)}</h3>
            <p className="stat-meta">
              {stats.total > 0
                ? `${((stats.house / stats.total) * 100).toFixed(1)}%`
                : '0%'}
            </p>
          </div>
        </div>
      </div>

      {accounts.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h3>No data yet</h3>
          <p>Add accounts manually or import data to get started!</p>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
