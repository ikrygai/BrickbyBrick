# BrickByBrick - Development Notes

## Project Overview
BrickByBrick is a personal finance application built with React, designed to track net worth across multiple accounts and eventually become a micro SaaS product. The app is inspired by Monarch Money's clean UI/UX.

## Developer Background
- New to modern web development (C++ background from 20 years ago)
- Building incrementally in small feature chunks
- Focus on practical, working features over perfection

## Tech Stack
- **Framework**: React (Create React App)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Data Persistence**: localStorage (client-side)
- **Excel Import**: xlsx library
- **OCR**: Tesseract.js
- **Styling**: CSS modules per component
- **Design**: Monarch Money-inspired layout

## Project Structure
```
src/
├── App.js                          # Main app with routing
├── App.css                         # Global styles
├── components/
│   ├── Sidebar.js                  # Navigation sidebar
│   ├── Sidebar.css
│   ├── DashboardPage.js            # Dashboard with widgets
│   ├── DashboardPage.css
│   ├── NetWorthTracker.js          # Manual data entry
│   ├── NetWorthTracker.css
│   ├── DataImport.js               # Excel & Screenshot import
│   └── DataImport.css
```

## Data Model

### Account Object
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

### Storage
- Key: `brickbybrick-accounts`
- Format: JSON array of account objects
- Location: browser localStorage

## Source Data
User has existing Excel file with 318 rows of historical account data:
- File: `/Users/bliz1/Library/CloudStorage/Dropbox/Finance - Account.xlsx`
- Sheet: "Data Input"
- Columns: Year, Month, Platform, Account Name, Account Owner, Account No, Account Type, Amount, Note
- 39 different accounts across 13 platforms
- Multiple family members tracked

## Development Timeline

### Session 1: Initial Setup & Net Worth Tracking
1. Created React app "brickbybrick"
2. Built NetWorthTracker component with manual data entry
3. Added localStorage persistence
4. Implemented custom input toggle for Account Owner and Account Type fields
5. Added month/year filtering
6. Built summary cards showing totals by category

### Session 2: Import Features
1. Added Excel import with xlsx library
2. Added Screenshot OCR import with Tesseract.js
3. Fixed critical bug: only 10 rows imported instead of all data
4. Separated preview (first 10) from full import data

### Session 3: UI/UX Redesign
1. Created Sidebar component (collapsible, Monarch Money style)
2. Created DashboardPage with widgets
3. Updated color scheme (dark sidebar #1a1d2e, purple accents #8b5cf6)
4. Implemented page routing in App.js
5. Removed duplicate import section from NetWorthTracker

### Session 4: Clipboard & OCR Enhancements
1. Added clipboard paste functionality for screenshots (Cmd+V/Ctrl+V)
2. Created animated paste area UI
3. Added pasted image preview
4. Improved OCR parsing logic:
   - Intelligent platform detection (12+ banks/platforms)
   - Month/year detection from text
   - Account type detection from keywords
   - Better account name extraction
5. Built editable table for OCR results
6. Removed raw text display, focused on direct import workflow
7. Added inline editing for all fields including year/month

## Key Design Decisions

### Why localStorage?
- No backend needed for MVP
- Instant persistence
- Works offline
- Easy to migrate to backend later

### Why Separate Preview and Full Data?
- Performance: showing 318 rows in a table would be slow
- User Experience: preview gives confidence without overwhelming
- Critical fix: ensures all data is imported, not just preview

### Why Editable Table for OCR?
- OCR is never 100% accurate
- Removing friction: edit mistakes inline rather than export → Excel → import
- Faster workflow for screenshot-based updates

### Why Intelligent Detection?
- Reduces manual data entry
- Platform detection saves typing common bank names
- Date detection handles statement dates automatically
- Account type detection pre-categorizes accounts

## Common Platforms Detected
- DBS, POSB, OCBC, UOB (Singapore banks)
- Citibank, HSBC, Maybank, Standard Chartered (International)
- CPF (Retirement)
- Manulife, AIA, Prudential, NTUC Income (Insurance/Investment)

## Account Type Detection Keywords
- **Cash**: savings, save
- **Investment**: investment, invest, equity, stock, bond, fund
- **Retirement**: cpf, retirement, ira, 401k, srs
- **House**: property, house, home, mortgage

## Known Limitations

### OCR Accuracy
- Text extraction accuracy varies by image quality
- Complex table layouts may confuse parser
- Manual review still required
- Best with clean, high-contrast screenshots

### Current Scope
- Single-user (no authentication)
- No backend (localStorage only)
- No transaction tracking yet
- No budget tracking yet
- No data visualization/charts yet

## Performance Considerations
- Preview limited to 10 rows for quick display
- Full data stored separately for complete import
- OCR processing shows progress indicator (can take 5-30 seconds)
- Table uses virtual scrolling for large datasets

## Browser Compatibility
- Requires modern browser with localStorage support
- Clipboard API for paste functionality (Chrome, Firefox, Safari)
- FileReader API for file uploads
- ES6+ JavaScript features

## Future Considerations
- Backend database (PostgreSQL, MongoDB)
- User authentication
- Multi-user support
- Transaction tracking
- Budget management
- Data visualization (charts, trends)
- PDF statement parsing (more complex than images)
- Mobile app
- Export functionality
- Recurring entries
- Account linking/syncing with banks
- Currency conversion

## Development Environment
- Node.js v22.19.0 (via nvm)
- npm for package management
- React Dev Server (localhost:3000)
- Hot reload enabled for development

## Testing Approach
- Manual testing with real Excel data (318 rows)
- Screenshot testing with bank statements
- Browser localStorage inspection
- Visual verification of UI components

## Color Palette
- **Background**: #f8fafc (light gray)
- **Sidebar**: #1a1d2e (dark blue-gray)
- **Primary Purple**: #8b5cf6 → #a78bfa (gradient)
- **Secondary Purple**: #667eea → #764ba2 (gradient)
- **Text Dark**: #1a1d2e, #333
- **Text Medium**: #64748b, #666
- **Border**: #e0e0e0
- **Hover**: #f8f9fa

## Dependencies
```json
{
  "xlsx": "Excel file parsing",
  "tesseract.js": "OCR text extraction",
  "react": "UI framework",
  "react-dom": "React rendering"
}
```

## Development Workflow
1. Plan feature in small chunks
2. Implement incrementally
3. Test with real data
4. Iterate based on user feedback
5. Keep it simple and working

## Lessons Learned
1. Start with working features, optimize later
2. Real user data reveals edge cases
3. OCR requires manual review - embrace it, don't fight it
4. Preview vs. full data separation is critical for UX
5. Editable tables > complex auto-parsing
6. Intelligent defaults > empty fields
