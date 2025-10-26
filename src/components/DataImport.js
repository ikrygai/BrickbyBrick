import React, { useState, useEffect, useRef } from 'react';
import * as XLSX from 'xlsx';
import Tesseract from 'tesseract.js';
import './DataImport.css';

function DataImport() {
  const [excelData, setExcelData] = useState([]);
  const [excelPreview, setExcelPreview] = useState([]);
  const [ocrText, setOcrText] = useState('');
  const [ocrData, setOcrData] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [showPasteArea, setShowPasteArea] = useState(false);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    // Add paste event listener
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          handleImageUpload({ target: { files: [blob] } });
          setShowPasteArea(false);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // Excel Import Functions
  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      const formattedData = jsonData.map((row, index) => ({
        id: Date.now().toString() + index,
        year: row.Year || new Date().getFullYear(),
        month: row.Month || '',
        platform: row.Platform || '',
        accountName: row['Account Name'] || row.AccountName || '',
        accountOwner: row['Account Owner'] || row.AccountOwner || '',
        accountNo: row['Account No'] || row.AccountNo || '',
        accountType: row['Account Type'] || row.AccountType || '',
        amount: parseFloat(row.Amount) || 0,
        note: row.Note || '',
        createdAt: new Date().toISOString(),
      }));

      setExcelData(formattedData);
      setExcelPreview(formattedData.slice(0, 10));
    };

    reader.readAsArrayBuffer(file);
  };

  const importExcelData = () => {
    if (excelData.length === 0) {
      alert('No data to import');
      return;
    }

    const existing = JSON.parse(localStorage.getItem('brickbybrick-accounts') || '[]');
    const combined = [...existing, ...excelData];
    localStorage.setItem('brickbybrick-accounts', JSON.stringify(combined));

    alert(`Successfully imported ${excelData.length} accounts!`);
    setExcelData([]);
    setExcelPreview([]);
    fileInputRef.current.value = '';
  };

  // OCR Functions
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsProcessing(true);
    setUploadedImage(URL.createObjectURL(file));

    try {
      const result = await Tesseract.recognize(file, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            console.log(`Progress: ${Math.round(m.progress * 100)}%`);
          }
        },
      });

      const extractedText = result.data.text;
      setOcrText(extractedText);
      parseOCRText(extractedText);
    } catch (error) {
      console.error('OCR Error:', error);
      alert('Error processing image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const parseOCRText = (text) => {
    const lines = text.split('\n').filter((line) => line.trim());

    // Detect platform
    const platform = detectPlatform(text);

    // Detect month and year
    const { month, year } = detectDate(text);

    // Try to find account information
    const accounts = [];

    // Look for account patterns
    lines.forEach((line) => {
      // Skip header/title lines
      if (line.toLowerCase().includes('statement') ||
          line.toLowerCase().includes('balance') ||
          line.length < 3) {
        return;
      }

      // Try to extract account name and amount
      const amountMatch = line.match(/[\$]?\s*([\d,]+\.?\d*)/);
      if (amountMatch) {
        const amount = parseFloat(amountMatch[1].replace(/,/g, ''));

        // Get account name (text before amount)
        let accountName = line.substring(0, line.indexOf(amountMatch[0])).trim();
        accountName = cleanAccountName(accountName);

        if (accountName && amount > 0) {
          accounts.push({
            id: Date.now().toString() + Math.random(),
            year: year,
            month: month,
            platform: platform,
            accountName: accountName,
            accountOwner: '',
            accountNo: '',
            accountType: detectAccountType(accountName),
            amount: amount,
            note: '',
            createdAt: new Date().toISOString(),
          });
        }
      }
    });

    setOcrData(accounts.length > 0 ? accounts : [createDefaultAccount(platform, month, year)]);
  };

  const detectPlatform = (text) => {
    const platforms = {
      'dbs': /\b(dbs|development bank of singapore)\b/i,
      'posb': /\bposb\b/i,
      'ocbc': /\bocbc\b/i,
      'uob': /\buob\b/i,
      'citibank': /\b(citi|citibank)\b/i,
      'hsbc': /\bhsbc\b/i,
      'maybank': /\bmaybank\b/i,
      'standard chartered': /\bstandard chartered\b/i,
      'cpf': /\bcpf\b/i,
      'manulife': /\bmanulife\b/i,
      'aia': /\baia\b/i,
      'prudential': /\bprudential\b/i,
      'ntuc income': /\bntuc income\b/i,
    };

    for (const [name, regex] of Object.entries(platforms)) {
      if (regex.test(text)) {
        return name.toUpperCase();
      }
    }

    return 'Unknown';
  };

  const detectDate = (text) => {
    const months = ['january', 'february', 'march', 'april', 'may', 'june',
                   'july', 'august', 'september', 'october', 'november', 'december'];

    let month = new Date().toLocaleString('default', { month: 'long' });
    let year = new Date().getFullYear();

    // Try to find month
    months.forEach((m) => {
      if (text.toLowerCase().includes(m)) {
        month = m.charAt(0).toUpperCase() + m.slice(1);
      }
    });

    // Try to find year (4-digit number)
    const yearMatch = text.match(/\b(20\d{2})\b/);
    if (yearMatch) {
      year = parseInt(yearMatch[1]);
    }

    return { month, year };
  };

  const detectAccountType = (accountName) => {
    const name = accountName.toLowerCase();

    if (name.includes('cpf') || name.includes('retirement') ||
        name.includes('ira') || name.includes('401k') || name.includes('srs')) {
      return 'Retirement';
    }

    if (name.includes('investment') || name.includes('invest') ||
        name.includes('equity') || name.includes('stock') ||
        name.includes('bond') || name.includes('fund')) {
      return 'Investment';
    }

    if (name.includes('property') || name.includes('house') ||
        name.includes('home') || name.includes('mortgage')) {
      return 'House';
    }

    if (name.includes('savings') || name.includes('save')) {
      return 'Cash';
    }

    return 'Cash'; // Default
  };

  const cleanAccountName = (name) => {
    // Remove common prefixes/noise
    name = name.replace(/^(account|acc|a\/c|no\.?|number|#)\s*/i, '');
    name = name.replace(/[^\w\s-]/g, '');
    return name.trim();
  };

  const createDefaultAccount = (platform, month, year) => {
    return {
      id: Date.now().toString(),
      year: year,
      month: month,
      platform: platform,
      accountName: '',
      accountOwner: '',
      accountNo: '',
      accountType: '',
      amount: 0,
      note: '',
      createdAt: new Date().toISOString(),
    };
  };

  const handleOCRDataChange = (id, field, value) => {
    setOcrData(ocrData.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const importOCRData = () => {
    if (ocrData.length === 0) {
      alert('No data to import');
      return;
    }

    // Filter out empty rows
    const validData = ocrData.filter(item =>
      item.accountName && item.amount > 0
    );

    if (validData.length === 0) {
      alert('Please fill in at least Account Name and Amount for one row');
      return;
    }

    const existing = JSON.parse(localStorage.getItem('brickbybrick-accounts') || '[]');
    const combined = [...existing, ...validData];
    localStorage.setItem('brickbybrick-accounts', JSON.stringify(combined));

    alert(`Successfully imported ${validData.length} accounts!`);
    setOcrData([]);
    setOcrText('');
    setUploadedImage(null);
    if (imageInputRef.current) imageInputRef.current.value = '';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="data-import">
      <h1 className="page-title">Import Data</h1>

      {/* Excel Import Section */}
      <div className="import-section card">
        <h2 className="section-title">📊 Excel Import</h2>
        <p className="section-description">
          Upload an Excel file (.xlsx) with columns: Year, Month, Platform, Account Name,
          Account Owner, Account No, Account Type, Amount, Note
        </p>

        <div className="upload-area">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleExcelUpload}
            className="file-input"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="upload-btn"
          >
            Choose Excel File
          </button>
        </div>

        {excelPreview.length > 0 && (
          <>
            <div className="preview-header">
              <h3>Preview (showing first 10 of {excelData.length} rows)</h3>
              <button onClick={importExcelData} className="import-btn">
                Import {excelData.length} Accounts
              </button>
            </div>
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
                  </tr>
                </thead>
                <tbody>
                  {excelPreview.map((row) => (
                    <tr key={row.id}>
                      <td>{row.year}</td>
                      <td>{row.month}</td>
                      <td>{row.platform}</td>
                      <td>{row.accountName}</td>
                      <td>{row.accountOwner}</td>
                      <td>{row.accountNo}</td>
                      <td>{row.accountType}</td>
                      <td>{formatCurrency(row.amount)}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* OCR Screenshot Import Section */}
      <div className="import-section card">
        <h2 className="section-title">📸 Screenshot Import (OCR)</h2>
        <p className="section-description">
          Paste (Cmd+V / Ctrl+V) or upload a screenshot of your bank statement.
          We'll automatically detect the platform, date, and account details.
        </p>

        <div className="upload-area">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input"
          />
          <button
            onClick={() => imageInputRef.current?.click()}
            className="upload-btn"
          >
            Upload Screenshot
          </button>
          <button
            onClick={() => setShowPasteArea(!showPasteArea)}
            className="paste-btn"
          >
            {showPasteArea ? 'Hide' : 'Show'} Paste Area
          </button>
        </div>

        {showPasteArea && (
          <div className="paste-area">
            <div className="paste-icon">📋</div>
            <p>Press Cmd+V (Mac) or Ctrl+V (Windows) to paste screenshot</p>
          </div>
        )}

        {uploadedImage && (
          <div className="image-preview">
            <h3>Uploaded Image:</h3>
            <img src={uploadedImage} alt="Uploaded" />
          </div>
        )}

        {isProcessing && (
          <div className="processing">
            <div className="loading-spinner"></div>
            <p>Processing image with OCR... This may take 5-30 seconds</p>
          </div>
        )}

        {ocrData.length > 0 && !isProcessing && (
          <>
            <div className="preview-header">
              <h3>Review & Edit OCR Results</h3>
              <button onClick={importOCRData} className="import-btn">
                Import {ocrData.length} Accounts
              </button>
            </div>
            <div className="editable-table">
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
                  </tr>
                </thead>
                <tbody>
                  {ocrData.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <input
                          type="number"
                          value={row.year}
                          onChange={(e) => handleOCRDataChange(row.id, 'year', parseInt(e.target.value))}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.month}
                          onChange={(e) => handleOCRDataChange(row.id, 'month', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.platform}
                          onChange={(e) => handleOCRDataChange(row.id, 'platform', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.accountName}
                          onChange={(e) => handleOCRDataChange(row.id, 'accountName', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.accountOwner}
                          onChange={(e) => handleOCRDataChange(row.id, 'accountOwner', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.accountNo}
                          onChange={(e) => handleOCRDataChange(row.id, 'accountNo', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.accountType}
                          onChange={(e) => handleOCRDataChange(row.id, 'accountType', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={row.amount}
                          onChange={(e) => handleOCRDataChange(row.id, 'amount', parseFloat(e.target.value) || 0)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.note}
                          onChange={(e) => handleOCRDataChange(row.id, 'note', e.target.value)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default DataImport;
