# TODO - BrickByBrick Roadmap

## Immediate Priorities (Next Session)

### 🔧 Bug Fixes & Polish
- [ ] Test OCR with real bank statements and refine detection patterns
- [ ] Add more platform detection patterns (expand beyond current 12 platforms)
- [ ] Improve account name cleaning (remove more noise/prefixes)
- [ ] Add input validation feedback (highlight required fields)
- [ ] Fix any responsive design issues on mobile
- [ ] Add loading states for Excel processing
- [ ] Handle edge cases in amount parsing (negative numbers, different formats)

### 📊 Data Visualization
- [ ] Add net worth trend chart (line chart over time)
- [ ] Add category breakdown pie/donut chart
- [ ] Add month-over-month comparison chart
- [ ] Create "Growth" widget showing % change
- [ ] Add sparklines to summary cards

### 🎯 User Experience Enhancements
- [ ] Add bulk edit functionality (edit multiple rows at once)
- [ ] Add row selection with checkboxes
- [ ] Add "Edit" button for existing account entries (currently only delete)
- [ ] Add account number masking (show last 4 digits only)
- [ ] Add search/filter in accounts table
- [ ] Add sorting by column (click headers to sort)
- [ ] Add pagination for large datasets
- [ ] Add keyboard shortcuts (e.g., Cmd+K for quick add)

## Short-term Features (Next Few Weeks)

### 💳 Transaction Tracking
- [ ] Design transaction data model
- [ ] Create transaction entry form
- [ ] Add transaction import from CSV
- [ ] Link transactions to accounts
- [ ] Add transaction categorization
- [ ] Build transaction list view with filters
- [ ] Add monthly spending summary

### 📈 Budget Management
- [ ] Create budget setting interface
- [ ] Add budget categories
- [ ] Track spending vs budget
- [ ] Show budget progress bars
- [ ] Add budget alerts/warnings
- [ ] Monthly budget templates

### 📤 Data Export
- [ ] Export to Excel (.xlsx)
- [ ] Export to CSV
- [ ] Export to PDF report
- [ ] Add date range selection for exports
- [ ] Include charts in PDF exports

### 🔄 Data Management
- [ ] Add duplicate detection (warn before importing duplicates)
- [ ] Add data backup/restore functionality
- [ ] Add data merge from multiple sources
- [ ] Add undo/redo for edits and imports
- [ ] Add account archiving (soft delete)
- [ ] Add bulk delete with confirmation

## Medium-term Features (1-3 Months)

### 🏦 Account Features
- [ ] Add account grouping/categories (beyond just type)
- [ ] Add account goals (savings targets)
- [ ] Add recurring account updates (auto-populate monthly)
- [ ] Add account notes/attachments
- [ ] Add account history/audit log
- [ ] Support multiple currencies with conversion

### 📄 PDF Statement Processing
- [ ] PDF text extraction
- [ ] PDF table detection
- [ ] Bank-specific PDF parsers (DBS, OCBC, UOB, etc.)
- [ ] Multi-page PDF support
- [ ] Handle scanned PDFs with OCR

### 🎨 UI/UX Improvements
- [ ] Dark mode toggle
- [ ] Theme customization
- [ ] Custom account type colors
- [ ] Animated transitions
- [ ] Tooltips and help text
- [ ] Onboarding flow for new users
- [ ] Tutorial/guide overlay

### 🔒 Settings & Preferences
- [ ] Build settings page
- [ ] Add user profile management
- [ ] Currency preference
- [ ] Date format preference
- [ ] Account owner presets management
- [ ] Platform presets management
- [ ] Export/import settings

## Long-term Vision (3-6+ Months)

### ☁️ Backend & Database
- [ ] Design backend API architecture
- [ ] Set up PostgreSQL/MongoDB database
- [ ] Create RESTful API endpoints
- [ ] Add user authentication (email/password)
- [ ] Add OAuth login (Google, Apple)
- [ ] Migrate from localStorage to backend
- [ ] Add data sync across devices
- [ ] Add real-time updates (WebSocket)

### 👥 Multi-user Support
- [ ] User registration/login
- [ ] User session management
- [ ] Password reset functionality
- [ ] Email verification
- [ ] User profile pages
- [ ] Shared accounts (family members)
- [ ] Permission management (view/edit rights)

### 🔗 Bank Integration
- [ ] Research bank API availability (Plaid, Yodlee)
- [ ] Implement bank connection flow
- [ ] Automatic account balance updates
- [ ] Transaction auto-import
- [ ] Handle MFA/2FA for bank logins
- [ ] Support for multiple countries/banks

### 📱 Mobile App
- [ ] React Native mobile app
- [ ] iOS app (App Store)
- [ ] Android app (Play Store)
- [ ] Mobile-specific features (camera for receipts)
- [ ] Push notifications
- [ ] Offline mode with sync

### 💰 Micro SaaS Features
- [ ] Pricing tiers (free, pro, premium)
- [ ] Payment integration (Stripe)
- [ ] Subscription management
- [ ] Usage analytics
- [ ] Admin dashboard
- [ ] Customer support system
- [ ] Marketing website
- [ ] Blog/content

### 📊 Advanced Analytics
- [ ] Net worth projections/forecasting
- [ ] Investment return tracking
- [ ] Tax reporting
- [ ] Financial ratios/metrics
- [ ] Goal tracking with milestones
- [ ] Scenario planning (what-if analysis)
- [ ] Retirement calculator
- [ ] Debt payoff calculator

### 🤝 Collaboration Features
- [ ] Share reports with advisors
- [ ] Export for tax preparation
- [ ] Family account consolidation
- [ ] Account sharing with spouse
- [ ] Comments/notes on transactions
- [ ] Approval workflows

### 🔐 Security Enhancements
- [ ] Two-factor authentication
- [ ] Encryption at rest
- [ ] Encryption in transit (HTTPS)
- [ ] Security audit logging
- [ ] Data breach monitoring
- [ ] Compliance with regulations (GDPR, etc.)
- [ ] Secure file upload with virus scanning

## Technical Debt & Infrastructure

### 🛠️ Code Quality
- [ ] Add ESLint configuration
- [ ] Add Prettier for code formatting
- [ ] Set up Git hooks (pre-commit)
- [ ] Add TypeScript for type safety
- [ ] Write unit tests (Jest)
- [ ] Write integration tests
- [ ] Add E2E tests (Cypress/Playwright)
- [ ] Set up CI/CD pipeline

### 📦 Build & Deployment
- [ ] Optimize production build
- [ ] Set up hosting (Vercel, Netlify, AWS)
- [ ] Add CDN for assets
- [ ] Implement caching strategies
- [ ] Add error tracking (Sentry)
- [ ] Add analytics (Google Analytics, Mixpanel)
- [ ] Set up staging environment
- [ ] Domain and SSL setup

### 📖 Documentation
- [ ] Write user guide
- [ ] Create API documentation
- [ ] Add inline code comments
- [ ] Create architecture diagrams
- [ ] Write contributing guide
- [ ] Add FAQ page
- [ ] Create video tutorials

## Ideas for Future Exploration

### 🧪 Experimental Features
- [ ] AI-powered transaction categorization
- [ ] Natural language queries ("Show my spending last month")
- [ ] Chatbot for financial Q&A
- [ ] Receipt scanning with AI
- [ ] Smart savings recommendations
- [ ] Investment portfolio analysis
- [ ] Credit score tracking
- [ ] Bill negotiation alerts

### 🌍 Localization
- [ ] Multi-language support (i18n)
- [ ] Regional date formats
- [ ] Regional currency formats
- [ ] Regional bank integrations

### ♿ Accessibility
- [ ] WCAG 2.1 AA compliance
- [ ] Screen reader optimization
- [ ] Keyboard navigation
- [ ] High contrast mode
- [ ] Font size controls

## Completed ✅
- [x] Create React app structure
- [x] Build net worth tracker with manual entry
- [x] Add localStorage persistence
- [x] Implement Excel import
- [x] Add Screenshot OCR import
- [x] Create Monarch Money-inspired UI
- [x] Build collapsible sidebar navigation
- [x] Add dashboard page
- [x] Implement clipboard paste for screenshots
- [x] Add intelligent platform detection
- [x] Add month/year detection
- [x] Add account type detection
- [x] Create editable table for OCR review
- [x] Fix preview vs. full import bug
- [x] Add custom input fields for owner/type

---

## Priority Legend
- 🔥 **Critical** - Must have for basic functionality
- ⭐ **High** - Important for user experience
- 💡 **Medium** - Nice to have, enhances product
- 🎨 **Low** - Polish, optimization, future consideration

## Notes
- Focus on working features over perfection
- Build incrementally in small chunks
- Test with real data frequently
- Get user feedback early and often
- Keep it simple and maintainable
