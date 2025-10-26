# Quick Context Summary for Claude.ai/code

## 👋 Getting Started

I'm working on **BrickByBrick**, a personal finance app built with React that tracks net worth and will eventually become a micro SaaS product.

**Project Location**: `/Users/bliz1/Vibe Coding Projects/brickbybrick`

**Start Dev Server**:
```bash
cd "/Users/bliz1/Vibe Coding Projects/brickbybrick"
source ~/.nvm/nvm.sh  # Load Node.js
npm start             # Starts on localhost:3000
```

## 📚 Documentation Files

I've created comprehensive documentation for context:

1. **DEVELOPMENT_NOTES.md** - Complete development history, technical decisions, data models, and lessons learned
2. **CHANGELOG.md** - All implemented features, bug fixes, and known issues
3. **TODO.md** - Roadmap with immediate priorities, short/medium/long-term features

**Read these files first to understand the full context!**

## ✅ Current Status

The app is **fully functional** with these features completed:

### Core Features
- ✅ **Net Worth Tracking** - Manual data entry with comprehensive forms
- ✅ **Excel Import** - Upload .xlsx files, imports ALL rows (tested with 318 rows)
- ✅ **OCR Screenshot Import** - Paste (Cmd+V) or upload images with intelligent detection:
  - Auto-detects platform (12+ banks: DBS, OCBC, UOB, CPF, etc.)
  - Auto-detects month/year from statement dates
  - Auto-categorizes account types (Cash, Investment, Retirement, House)
  - Editable table for quick review before import
- ✅ **Monarch Money UI** - Clean sidebar navigation, purple gradient theme
- ✅ **Dashboard** - Overview page with net worth widgets
- ✅ **localStorage Persistence** - All data auto-saved

## 🏗️ Architecture

**Tech Stack**:
- React (Create React App)
- localStorage (client-side persistence)
- xlsx library (Excel import)
- Tesseract.js (OCR)

**Key Components**:
- `App.js` - Main routing
- `Sidebar.js` - Navigation
- `NetWorthTracker.js` - Manual data entry
- `DataImport.js` - Excel & OCR import
- `DashboardPage.js` - Dashboard widgets

**Data Model**: See DEVELOPMENT_NOTES.md for complete account object structure

## 🎯 What to Work on Next

Check **TODO.md** for the full roadmap. Top priorities:

### Immediate (High Value)
1. **Data Visualization** - Add charts (net worth trends, category breakdowns)
2. **Edit Functionality** - Add edit button for existing accounts (currently only delete)
3. **Search/Filter** - Add table search and column sorting
4. **OCR Refinement** - Test with real bank statements, add more platform patterns

### Short-term
1. **Transaction Tracking** - Import and categorize transactions
2. **Budget Management** - Set budgets and track spending
3. **Data Export** - Export to Excel/CSV/PDF

### Long-term
1. **Backend** - Move from localStorage to PostgreSQL/MongoDB
2. **Authentication** - Multi-user support
3. **Bank Integration** - Plaid/Yodlee for auto-sync
4. **Mobile App** - React Native

## 📊 Source Data

User has existing Excel with 318 historical account entries:
- File: `/Users/bliz1/Library/CloudStorage/Dropbox/Finance - Account.xlsx`
- 39 accounts across 13 platforms
- Multiple family members (Lewis, Meen, Emmalyn, Elden)

## 🐛 Known Issues

- OCR accuracy varies with image quality (manual review required)
- No data export yet
- No backend (localStorage only)
- Single-user only (no auth)
- No charts/visualization yet

## 💡 Development Philosophy

- Build in small, working chunks
- Test with real data
- Prioritize working features over perfection
- Keep it simple and maintainable
- User is new to web dev (C++ background from 20 years ago)

## 🚀 Quick Commands

```bash
# Start development
npm start

# Build for production
npm run build

# View in browser
open http://localhost:3000
```

## 📖 How to Continue

1. **Read DEVELOPMENT_NOTES.md** for complete context
2. **Read CHANGELOG.md** to see what's implemented
3. **Read TODO.md** to see what's next
4. **Check the code** in `src/components/` to understand implementation
5. **Ask questions** about anything unclear!

---

**Let's build something great! 🚀**
