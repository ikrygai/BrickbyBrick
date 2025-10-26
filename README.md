# BrickByBrick - Personal Finance & Net Worth Tracker

A modern, intuitive personal finance application built with React to track net worth, manage accounts, and gain financial insights.

## Features

- **Net Worth Tracking** - Manual data entry with comprehensive forms
- **Excel Import** - Upload .xlsx files with full data import (tested with 318+ rows)
- **OCR Screenshot Import** - Paste or upload bank statement screenshots with intelligent detection
- **Intelligent Detection** - Auto-detects platform, date, and account type from screenshots
- **Monarch Money UI** - Clean sidebar navigation with purple gradient theme
- **Dashboard** - Overview with net worth widgets and category breakdowns
- **localStorage Persistence** - All data auto-saved locally

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Tech Stack

- React 18
- localStorage (client-side persistence)
- xlsx library (Excel import)
- Tesseract.js (OCR)
- CSS Modules

## Documentation

- **CONTEXT.md** - Quick overview and getting started guide
- **DEVELOPMENT_NOTES.md** - Complete development history and technical decisions
- **CHANGELOG.md** - All implemented features and known issues
- **TODO.md** - Roadmap with priorities and future features

## Supported Platforms

### Banks
- DBS, POSB, OCBC, UOB (Singapore)
- Citibank, HSBC, Maybank, Standard Chartered

### Retirement
- CPF

### Insurance/Investment
- Manulife, AIA, Prudential, NTUC Income

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## What's Next?

See **TODO.md** for the complete roadmap. Top priorities:

1. Data Visualization (charts, trends)
2. Edit Functionality (edit existing accounts)
3. Search/Filter (table search, column sorting)
4. Transaction Tracking
5. Budget Management

## License

Private project - All rights reserved

## Developer

Built by a developer new to web development, learning React and modern web technologies.

**Let's build something great!**
