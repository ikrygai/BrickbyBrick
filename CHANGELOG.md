# Changelog - BrickByBrick

All notable changes to this project will be documented in this file.

## [0.1.0] - Current Version

### ✅ Completed Features

#### Core Functionality
- **Net Worth Tracking** - Manual data entry with comprehensive forms
  - Year and month selection
  - Platform, account name, account number fields
  - Account owner and account type with custom input toggle
  - Amount and notes fields
  - Form validation
  - Data saved to localStorage

- **Excel Import** - Upload .xlsx files with full data import
  - File upload interface
  - xlsx library integration
  - Preview first 10 rows
  - Import ALL rows (tested with 318 rows)
  - Data validation and cleaning
  - Automatic mapping to account data model

- **OCR Screenshot Import** - Paste or upload images with intelligent detection
  - Drag-and-drop file upload
  - Clipboard paste (Cmd+V/Ctrl+V)
  - Animated paste area
  - Image preview
  - Tesseract.js OCR integration
  - Intelligent platform detection (12+ banks/platforms)
  - Auto-detect month/year from statement dates
  - Auto-categorize account types (Cash, Investment, Retirement, House)
  - Editable table for reviewing OCR results
  - Inline editing for all fields
  - Import to localStorage

#### UI/UX
- **Monarch Money-Inspired Design**
  - Clean, modern interface
  - Purple gradient theme (#8b5cf6 → #a78bfa)
  - Professional color palette
  - Consistent styling across components

- **Sidebar Navigation**
  - Collapsible sidebar
  - Dark theme (#1a1d2e)
  - Navigation links (Dashboard, Net Worth, Import)
  - Smooth animations
  - Responsive design

- **Dashboard Page**
  - Welcome message
  - Net worth overview widgets
  - Summary cards showing totals
  - Category breakdowns (Cash, Investment, Retirement, House)
  - Clean widget layout

- **Data Tables**
  - Display all account entries
  - Delete functionality
  - Sortable columns (basic)
  - Responsive table design
  - Month/year filtering

#### Data Persistence
- **localStorage Integration**
  - Auto-save all account entries
  - Key: `brickbybrick-accounts`
  - JSON format
  - Load on app startup
  - Persist across sessions

### 🐛 Bug Fixes
- **Fixed Excel Import Bug** - Only 10 rows were being imported instead of all rows
  - Separated preview (first 10 rows) from full import data
  - Now correctly imports all rows (tested with 318 rows)

- **Fixed OCR Parsing** - Improved text extraction and field detection
  - Better platform detection patterns
  - More robust month/year extraction
  - Improved account type detection
  - Cleaner account name extraction

- **Fixed Routing** - Removed duplicate import section from NetWorthTracker
  - Consolidated import functionality in DataImport component
  - Cleaner separation of concerns

### 🎨 Design Improvements
- Updated color scheme to match Monarch Money aesthetic
- Improved form layout and spacing
- Added hover states and transitions
- Responsive design for mobile devices
- Better visual hierarchy

### 🔧 Technical Improvements
- Implemented React Hooks (useState, useEffect, useRef)
- Modular component structure
- Separation of concerns (components, styling)
- Clean data model with consistent schema
- Efficient localStorage usage

## Known Issues

### OCR Limitations
- OCR accuracy varies with image quality
- Complex table layouts may confuse parser
- Manual review required for OCR results
- Best results with clean, high-contrast screenshots

### Missing Features
- No edit functionality for existing accounts (only delete)
- No data export (Excel, CSV, PDF)
- No charts/data visualization
- No search or advanced filtering
- No column sorting (beyond basic)
- No pagination for large datasets
- No backend/database (localStorage only)
- No user authentication
- Single-user only

### Platform Support
- Currently detects 12+ platforms (can be expanded)
- Limited to Singapore/international banks
- May not recognize all bank statement formats

## Supported Platforms

### Banks (Singapore)
- DBS
- POSB
- OCBC
- UOB

### Banks (International)
- Citibank
- HSBC
- Maybank
- Standard Chartered

### Retirement
- CPF

### Insurance/Investment
- Manulife
- AIA
- Prudential
- NTUC Income

## Data Model

### Account Object Structure
```javascript
{
  id: string,              // Unique ID (timestamp-based)
  year: number,            // e.g., 2025
  month: string,           // e.g., "January"
  platform: string,        // e.g., "DBS", "OCBC"
  accountName: string,     // e.g., "Savings Account"
  accountOwner: string,    // e.g., "Lewis", "Meen"
  accountNo: string,       // Optional account number
  accountType: string,     // "Cash", "Investment", "Retirement", "House"
  amount: number,          // Dollar amount
  note: string,            // Optional notes
  createdAt: string        // ISO timestamp
}
```

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Required Browser Features
- localStorage API
- Clipboard API (for paste functionality)
- FileReader API (for file uploads)
- ES6+ JavaScript support

## Performance
- Handles 318+ account entries efficiently
- OCR processing: 5-30 seconds depending on image
- Table preview limited to 10 rows for performance
- Full import processes all rows in background

## What's Next?

See **TODO.md** for the complete roadmap.

### Immediate Priorities
1. Data Visualization (charts, trends)
2. Edit Functionality (edit existing accounts)
3. Search/Filter (table search, column sorting)
4. OCR Refinement (more platforms, better accuracy)

### Coming Soon
- Transaction tracking
- Budget management
- Data export (Excel, CSV, PDF)
- Backend/database migration
- Multi-user support

---

**Version**: 0.1.0
**Last Updated**: October 2025
**Status**: Active Development
