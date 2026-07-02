# Kwacha Books

> A comprehensive financial management platform designed specifically for Malawian small businesses

## Overview

**Kwacha Books** is a modern, self-hosted financial management system tailored for Malawian entrepreneurs, traders, and small business owners. Unlike international platforms, Kwacha Books is built with understanding of the local business context, currency (Malawian Kwacha - MWK), compliance requirements, and operational challenges.

### Platform Philosophy
- **Locally Owned**: Complete control over your data and code
- **Open Source**: Transparent, modifiable, and trustworthy
- **Secure**: Your database, your infrastructure, your rules
- **Malawi-First**: Built for local business context, not adapted from foreign models

## Key Features

### 1. **Accounting & Bookkeeping**
- Double-entry accounting system
- MWK currency support with multi-currency tracking
- Automated journal entries
- Account reconciliation tools
- Financial statement generation (P&L, Balance Sheet, Cash Flow)

### 2. **Invoicing & Sales**
- Professional invoice generation (customizable with business branding)
- Invoice templates (standard, tax-inclusive, deposit-based)
- Payment tracking and reminders
- Bulk invoice generation
- Mobile-friendly invoice sharing

### 3. **Expense Management**
- Receipt scanning and OCR (local processing)
- Expense categorization (aligned with Malawi tax brackets)
- Receipt storage (on your server)
- Expense reports and analysis
- Supplier management

### 4. **Inventory Management**
- Stock level tracking
- Supplier and warehouse management
- Reorder point alerts
- Cost calculation (FIFO, LIFO, weighted average)
- Barcode/QR code support

### 5. **Tax Compliance (Malawi-Focused)**
- MTAX (Malawi Tax) integration ready
- VAT tracking and reporting
- Income tax estimates (based on Malawi tax tables)
- Deductible expense categorization
- Compliance calendar and reminders

### 6. **Business Analytics**
- Profitability analysis by product/service
- Cash flow forecasting
- Customer analytics (payment patterns, lifetime value)
- Seasonal trend analysis
- Customizable dashboards

### 7. **Team Management**
- Multi-user access with role-based permissions
- Activity audit logs
- User invitations and management
- Mobile app support

### 8. **Payment Integration**
- Malawi payment processor support (AirtelMoney, TNM Mpamba, Zanaco, Standard Bank)
- Payment reconciliation
- Automated payment reminders
- Multiple payment method tracking

### 9. **Reports & Insights**
- Customizable business reports
- Export to Excel, PDF
- Email scheduling
- Tax compliance reports
- Benchmark analysis (against similar businesses)

## Technology Stack

### Backend
- **Framework**: Node.js with Express.js / Python with Django/FastAPI
- **Database**: PostgreSQL (fully self-hosted)
- **API**: RESTful API with JWT authentication
- **Authentication**: OAuth 2.0, local authentication
- **File Storage**: Local file system or S3-compatible storage

### Frontend
- **Framework**: React.js / Vue.js
- **UI Components**: Custom component library
- **State Management**: Redux / Pinia
- **Mobile**: React Native / Flutter for mobile apps
- **PWA**: Progressive Web App support for offline access

### Infrastructure
- **Docker**: Containerized deployment
- **Database**: PostgreSQL with automatic backups
- **Security**: End-to-end encryption for sensitive data
- **Hosting**: Self-hosted on any VPS/dedicated server

## Project Structure

```
kwacha-books/
├── backend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── accounting/
│   │   │   ├── invoicing/
│   │   │   ├── expenses/
│   │   │   ├── inventory/
│   │   │   ├── payments/
│   │   │   └── reports/
│   │   ├── models/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── config/
│   ├── tests/
│   ├── migrations/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── dashboard/
│   │   │   ├── invoicing/
│   │   │   ├── accounting/
│   │   │   ├── inventory/
│   │   │   ├── reports/
│   │   │   └── settings/
│   │   ├── services/
│   │   ├── store/
│   │   ├── styles/
│   │   └── App.js
│   ├── public/
│   ├── tests/
│   └── package.json
├── mobile/
│   ├── src/
│   └── package.json
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
├── docs/
│   ├── INSTALLATION.md
│   ├── DEPLOYMENT.md
│   ├── API_DOCUMENTATION.md
│   ├── USER_GUIDE.md
│   └── DEVELOPER_GUIDE.md
└── .github/
    └── workflows/
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- Docker & Docker Compose (optional)
- Git

### Local Development Setup

```bash
# Clone the repository
git clone https://github.com/msc-020-22/kwacha-books-.git
cd kwacha-books-

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Set up environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Initialize database
cd ../backend
npm run migrate

# Start development servers
# Terminal 1: Backend
npm run dev

# Terminal 2: Frontend
cd ../frontend
npm start
```

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
```

## Database Schema (Core Entities)

### Users & Authentication
- Users
- Roles & Permissions
- Sessions
- Audit Logs

### Accounting
- Chart of Accounts
- General Ledger
- Journal Entries
- Accounts Receivable
- Accounts Payable

### Invoicing
- Invoices
- Invoice Items
- Customers
- Invoice Templates
- Payment Receipts

### Expenses
- Expenses
- Expense Categories
- Receipts (documents)
- Vendor Management

### Inventory
- Products/Services
- Stock Levels
- Warehouses
- Stock Movements
- Supplier Information

### Tax & Compliance
- Tax Settings
- Tax Rates
- Compliance Checklist
- Tax Documents

## API Endpoints (Overview)

```
Authentication
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/user

Accounting
GET    /api/accounting/chart-of-accounts
POST   /api/accounting/journal-entries
GET    /api/accounting/ledger
GET    /api/accounting/financial-statements

Invoicing
GET    /api/invoicing/invoices
POST   /api/invoicing/invoices
GET    /api/invoicing/invoices/:id
PUT    /api/invoicing/invoices/:id
POST   /api/invoicing/invoices/:id/send
GET    /api/invoicing/customers

Expenses
GET    /api/expenses
POST   /api/expenses
GET    /api/expenses/categories
GET    /api/expenses/reports

Inventory
GET    /api/inventory/products
POST   /api/inventory/products
GET    /api/inventory/stock
PUT    /api/inventory/stock/:productId

Payments
GET    /api/payments/transactions
POST   /api/payments/process
GET    /api/payments/methods

Reports
GET    /api/reports/profitability
GET    /api/reports/cash-flow
GET    /api/reports/tax-summary
GET    /api/reports/customer-analytics
```

## Security Considerations

1. **Data Ownership**: Your data lives on your server
2. **Encryption**: All sensitive data encrypted at rest and in transit (HTTPS/TLS)
3. **Authentication**: JWT tokens with refresh token rotation
4. **Authorization**: Role-based access control (RBAC)
5. **Audit Logging**: All actions logged for compliance and accountability
6. **Backup**: Automated database backups (configurable)
7. **Compliance**: GDPR-ready with data export/deletion features

## Malawi-Specific Features

### Currency & Localization
- MWK currency formatting (2 decimal places, K prefix)
- Malawi English (en-MW) locale
- Local date formats

### Tax Compliance
- Malawi VAT (16% standard rate)
- Income tax brackets (aligned with MRA guidelines)
- Tax deduction categories
- MTAX submission format support

### Payment Methods
- AirtelMoney integration
- TNM Mpamba integration
- Zanaco Mobile Banking
- Standard Bank integration
- Manual cash entry

### Business Context
- Support for informal businesses and traders
- Simple bookkeeping mode for micro-businesses
- Multi-currency tracking for import/export
- Informal/formal business toggle

## Roadmap

### Phase 1 (MVP)
- Core accounting system
- Invoice generation
- Basic expense tracking
- Financial reporting

### Phase 2
- Inventory management
- Payment integration
- Mobile app (basic)
- Tax compliance features

### Phase 3
- Advanced analytics
- Multi-entity support
- Banking integrations
- Automated reconciliation

### Phase 4
- AI-powered insights
- Predictive analytics
- Supply chain optimization
- Export/import management

## Contributing

As the complete owner of Kwacha Books:
1. All development is directed by your vision
2. Code reviews ensure quality and security
3. Changes are tracked in version control
4. Your intellectual property is protected

## Support & Documentation

- **User Guide**: `/docs/USER_GUIDE.md`
- **API Docs**: `/docs/API_DOCUMENTATION.md`
- **Developer Guide**: `/docs/DEVELOPER_GUIDE.md`
- **Installation Guide**: `/docs/INSTALLATION.md`
- **Deployment Guide**: `/docs/DEPLOYMENT.md`

## License

Kwacha Books™ - Proprietary Software
Copyright © 2026 msc-020-22. All rights reserved.

You own all intellectual property rights to this software. No redistribution without explicit permission.

## Support

For questions about your Kwacha Books installation:
1. Check the documentation in `/docs/`
2. Review API documentation
3. Contact your development team

## Intellectual Property Statement

Kwacha Books is your complete intellectual property. You own:
- All source code
- All database schemas
- All design patterns
- All business logic
- All deployment configurations

This is not an adaptation of another platform. It's built from scratch, specifically for Malawian small businesses, with your complete control and ownership.

---

**Built for Malawian Entrepreneurs. Owned by You. Controlled by You.**

🇲🇼 Kwacha Books - Financial Freedom for Malawi's Small Business Sector