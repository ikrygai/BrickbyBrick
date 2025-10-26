import React, { useState, useEffect } from 'react';
import './NetWorthTracker.css';

function NetWorthTracker() {
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    year: new Date().getFullYear(),
    month: new Date().toLocaleString('default', { month: 'long' }),
    platform: '',
    accountName: '',
    accountOwner: '',
    accountNo: '',
    accountType: '',
    amount: '',
    note: '',
  });

  const [filterYear, setFilterYear] = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');
  const [showCustomOwner, setShowCustomOwner] = useState(false);
  const [showCustomType, setShowCustomType] = useState(false);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const accountOwners = ['Lewis', 'Meen', 'Emmalyn', 'Elden'];
  const accountTypes = ['Cash', 'Investment', 'Retirement', 'House'];

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = () => {
    const stored = localStorage.getItem('brickbybrick-accounts');
    if (stored) {
      setAccounts(JSON.parse(stored));
    }
  };

  const saveAccounts = (newAccounts) => {
    localStorage.setItem('brickbybrick-accounts', JSON.stringify(newAccounts));
    setAccounts(newAccounts);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.platform || !formData.accountName || !formData.amount) {
      alert('Please fill in Platform, Account Name, and Amount');
      return;
    }

    const newAccount = {
      id: Date.now().toString(),
      ...formData,
      amount: parseFloat(formData.amount) || 0,
      createdAt: new Date().toISOString(),
    };

    const updatedAccounts = [...accounts, newAccount];
    saveAccounts(updatedAccounts);

    // Reset form
    setFormData({
      year: new Date().getFullYear(),
      month: new Date().toLocaleString('default', { month: 'long' }),
      platform: '',
      accountName: '',
      accountOwner: '',
      accountNo: '',
      accountType: '',
      amount: '',
      note: '',
    });

    alert('Account added successfully!');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this account?')) {
      const updatedAccounts = accounts.filter((acc) => acc.id !== id);
      saveAccounts(updatedAccounts);
    }
  };

  const getFilteredAccounts = () => {
    return accounts.filter((acc) => {
      const yearMatch = filterYear === 'all' || acc.year.toString() === filterYear;
      const monthMatch = filterMonth === 'all' || acc.month === filterMonth;
      return yearMatch && monthMatch;
    });
  };

  const calculateTotals = () => {
    const filtered = getFilteredAccounts();
    return {
      total: filtered.reduce((sum, acc) => sum + (parseFloat(acc.amount) || 0), 0),
      cash: filtered.filter(acc => acc.accountType === 'Cash').reduce((sum, acc) => sum + (parseFloat(acc.amount) || 0), 0),
      investment: filtered.filter(acc => acc.accountType === 'Investment').reduce((sum, acc) => sum + (parseFloat(acc.amount) || 0), 0),
      retirement: filtered.filter(acc => acc.accountType === 'Retirement').reduce((sum, acc) => sum + (parseFloat(acc.amount) || 0), 0),
      house: filtered.filter(acc => acc.accountType === 'House').reduce((sum, acc) => sum + (parseFloat(acc.amount) || 0), 0),
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getUniqueYears = () => {
    const years = accounts.map((acc) => acc.year);
    return [...new Set(years)].sort((a, b) => b - a);
  };

  const totals = calculateTotals();
  const filteredAccounts = getFilteredAccounts();

  return (
    <div className="networth-tracker">
      <h1 className="page-title">Net Worth Tracker</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card total">
          <h3>Total Net Worth</h3>
          <p className="amount">{formatCurrency(totals.total)}</p>
        </div>
        <div className="summary-card">
          <h3>Cash</h3>
          <p className="amount">{formatCurrency(totals.cash)}</p>
        </div>
        <div className="summary-card">
          <h3>Investment</h3>
          <p className="amount">{formatCurrency(totals.investment)}</p>
        </div>
        <div className="summary-card">
          <h3>Retirement</h3>
          <p className="amount">{formatCurrency(totals.retirement)}</p>
        </div>
        <div className="summary-card">
          <h3>House</h3>
          <p className="amount">{formatCurrency(totals.house)}</p>
        </div>
      </div>

      {/* Add Account Form */}
      <div className="form-section card">
        <h2 className="section-title">Add New Account</h2>
        <form onSubmit={handleSubmit} className="account-form">
          <div className="form-row">
            <div className="form-group">
              <label>Year *</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Month *</label>
              <select
                name="month"
                value={formData.month}
                onChange={handleInputChange}
                required
              >
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Platform *</label>
              <input
                type="text"
                name="platform"
                value={formData.platform}
                onChange={handleInputChange}
                placeholder="e.g., DBS, OCBC, UOB"
                required
              />
            </div>
            <div className="form-group">
              <label>Account Name *</label>
              <input
                type="text"
                name="accountName"
                value={formData.accountName}
                onChange={handleInputChange}
                placeholder="e.g., Savings Account"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Account Owner</label>
              <div className="custom-input-toggle">
                {!showCustomOwner ? (
                  <>
                    <select
                      name="accountOwner"
                      value={formData.accountOwner}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Owner</option>
                      {accountOwners.map((owner) => (
                        <option key={owner} value={owner}>
                          {owner}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="toggle-btn"
                      onClick={() => setShowCustomOwner(true)}
                    >
                      Custom
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      name="accountOwner"
                      value={formData.accountOwner}
                      onChange={handleInputChange}
                      placeholder="Enter custom owner"
                    />
                    <button
                      type="button"
                      className="toggle-btn"
                      onClick={() => setShowCustomOwner(false)}
                    >
                      Presets
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="form-group">
              <label>Account Number</label>
              <input
                type="text"
                name="accountNo"
                value={formData.accountNo}
                onChange={handleInputChange}
                placeholder="Optional"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Account Type</label>
              <div className="custom-input-toggle">
                {!showCustomType ? (
                  <>
                    <select
                      name="accountType"
                      value={formData.accountType}
                      onChange={handleInputChange}
                    >
                      <option value="">Select Type</option>
                      {accountTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="toggle-btn"
                      onClick={() => setShowCustomType(true)}
                    >
                      Custom
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      name="accountType"
                      value={formData.accountType}
                      onChange={handleInputChange}
                      placeholder="Enter custom type"
                    />
                    <button
                      type="button"
                      className="toggle-btn"
                      onClick={() => setShowCustomType(false)}
                    >
                      Presets
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="form-group">
              <label>Amount *</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Note</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleInputChange}
              placeholder="Optional notes"
              rows="3"
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Account
          </button>
        </form>
      </div>

      {/* Accounts Table */}
      <div className="table-section card">
        <div className="table-header">
          <h2 className="section-title">All Accounts ({filteredAccounts.length})</h2>
          <div className="filters">
            <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
              <option value="all">All Years</option>
              {getUniqueYears().map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
              <option value="all">All Months</option>
              {months.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredAccounts.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Month</th>
                  <th>Platform</th>
                  <th>Account Name</th>
                  <th>Owner</th>
                  <th>Account No</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Note</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((account) => (
                  <tr key={account.id}>
                    <td>{account.year}</td>
                    <td>{account.month}</td>
                    <td>{account.platform}</td>
                    <td>{account.accountName}</td>
                    <td>{account.accountOwner}</td>
                    <td>{account.accountNo}</td>
                    <td>{account.accountType}</td>
                    <td>{formatCurrency(account.amount)}</td>
                    <td>{account.note}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(account.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No accounts found. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default NetWorthTracker;
