# Kwacha Books - System Architecture

## Overview

Kwacha Books is built on a modern, scalable architecture designed for complete data ownership and control.

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE LAYER                     │
├──────────────────────┬──────────────────────┬───────────────┤
│   Web Frontend       │   Mobile App         │  Admin Panel  │
│   (React.js)         │   (React Native)     │  (Dashboard)  │
└──────────────────────┴──────────────────────┴───────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Authentication & Authorization (JWT)                  │ │
│  │  Rate Limiting & Security Headers                      │ │
│  │  Request Validation & Sanitization                     │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LOGIC LAYER                    │
├────────────┬──────────────┬──────────────┬─────────────────┤
│ Accounting │  Invoicing   │  Inventory   │   Payments      │
│ Service    │  Service     │  Service     │   Service       │
├────────────┼──────────────┼──────────────┼─────────────────┤
│ Expenses   │  Reports     │  Tax         │   Analytics     │
│ Service    │  Service     │  Service     │   Service       │
└────────────┴──────────────┴──────────────┴─────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  ORM/Query Builder                                     │ │
│  │  Database Connection Pooling                           │ │
│  │  Transaction Management                                │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATA STORAGE LAYER                        │
├──────────────────────┬──────────────────────┬───────────────┤
│  PostgreSQL DB       │  File Storage        │  Cache (Redis)│
│  (Your Server)       │  (Your Server)       │  (Optional)   │
└──────────────────────┴──────────────────────┴───────────────┘
```

## Component Architecture

### 1. Authentication & Security

**Components:**
- User authentication service
- JWT token manager
- Role-based access control (RBAC)
- Encryption service
- Audit logger

**Flow:**
1. User logs in with email/password
2. Credentials validated against database
3. JWT token generated (access + refresh tokens)
4. Token sent to client
5. Subsequent requests include token in Authorization header
6. Middleware validates token before processing request
7. User permissions checked for resource access
8. Action logged in audit trail

### 2. Accounting Service

**Core Entities:**
- Chart of Accounts
- General Ledger
- Journal Entries
- Transactions
- Reconciliation Records

**Key Features:**
- Double-entry bookkeeping validation
- Real-time account balancing
- Multi-currency support
- Automated journal entries
- Financial statement generation

**Database Schema (Core):**
```sql
CHART_OF_ACCOUNTS
├── id (PRIMARY KEY)
├── code (UNIQUE)
├── name
├── type (Asset, Liability, Equity, Revenue, Expense)
├── category
├── parent_account_id (FOREIGN KEY)
└── is_active

GENERAL_LEDGER
├── id (PRIMARY KEY)
├── account_id (FOREIGN KEY)
├── transaction_date
├── debit_amount
├── credit_amount
├── journal_entry_id (FOREIGN KEY)
├── description
└── created_at

JOURNAL_ENTRIES
├── id (PRIMARY KEY)
├── entry_date
├── description
├── total_debit
├── total_credit
├── status (Draft, Posted, Reversed)
└── created_by (FOREIGN KEY)
```

### 3. Invoicing Service

**Core Entities:**
- Customers
- Invoices
- Invoice Items
- Payment Receipts
- Invoice Templates

**Workflow:**
1. Create customer profile
2. Generate invoice from template
3. Add line items (products/services)
4. Calculate taxes and totals
5. Send invoice (email/SMS/print)
6. Track payment status
7. Record payment receipt
8. Update accounting entries

**Database Schema (Core):**
```sql
CUSTOMERS
├── id (PRIMARY KEY)
├── name
├── email
├── phone
├── address
├── city
├── tax_id
├── payment_terms
└── credit_limit

INVOICES
├── id (PRIMARY KEY)
├── invoice_number (UNIQUE)
├── customer_id (FOREIGN KEY)
├── invoice_date
├── due_date
├── subtotal
├── tax_amount
├── total_amount
├── status (Draft, Sent, Overdue, Paid)
├── currency
└── notes

INVOICE_ITEMS
├── id (PRIMARY KEY)
├── invoice_id (FOREIGN KEY)
├── product_id (FOREIGN KEY)
├── description
├── quantity
├── unit_price
├── tax_rate
├── line_total
└── notes

PAYMENT_RECEIPTS
├── id (PRIMARY KEY)
├── invoice_id (FOREIGN KEY)
├── payment_date
├── amount
├── payment_method
├── reference_number
├── notes
└── receipt_url
```

### 4. Expense Management Service

**Core Entities:**
- Expenses
- Expense Categories
- Receipt Documents
- Vendors
- Reimbursement Requests

**Features:**
- Receipt OCR processing
- Expense categorization (aligned with tax categories)
- Vendor tracking
- Reimbursement workflows
- Tax deduction analysis

**Database Schema (Core):**
```sql
EXPENSES
├── id (PRIMARY KEY)
├── category_id (FOREIGN KEY)
├── vendor_id (FOREIGN KEY)
├── amount
├── currency
├── expense_date
├── description
├── payment_method
├── status (Draft, Submitted, Approved, Paid)
├── receipt_id (FOREIGN KEY)
└── is_tax_deductible

EXPENSE_CATEGORIES
├── id (PRIMARY KEY)
├── name
├── description
├── tax_category (for MRA alignment)
├── is_deductible
└── parent_category_id (FOREIGN KEY)

RECEIPTS
├── id (PRIMARY KEY)
├── file_path (on your server)
├── file_type
├── file_size
├── upload_date
├── ocr_data (JSON)
│   ├── vendor_name
│   ├── amount
│   ├── date
│   └── items
└── processed_at
```

### 5. Inventory Service

**Core Entities:**
- Products
- Stock Levels
- Warehouses
- Stock Movements
- Suppliers

**Features:**
- Stock level tracking
- Low stock alerts
- Barcode/QR code support
- Stock valuation (FIFO, LIFO, Weighted Average)
- Multi-warehouse support

### 6. Payment Processing Service

**Supported Payment Methods:**
- Malawi Mobile Money (AirtelMoney, TNM Mpamba)
- Bank Transfers (Zanaco, Standard Bank)
- Cash payments (manual entry)
- Check payments

**Features:**
- Payment gateway integration
- Automatic reconciliation
- Payment status tracking
- Multi-currency conversion
- Webhook handling

### 7. Reporting Service

**Report Types:**
- Financial Statements (P&L, Balance Sheet, Cash Flow)
- Customer Analytics
- Profitability Analysis
- Tax Reports
- Cash Flow Forecasts
- Custom Reports

**Export Formats:**
- PDF
- Excel
- CSV
- JSON

### 8. Tax Compliance Service

**Features:**
- Malawi-specific tax calculations
- VAT tracking and reporting
- Income tax estimates
- Tax deduction categorization
- Compliance checklist
- MTAX submission preparation

## Database Design

### Core Database Technologies
- **Primary DB**: PostgreSQL
- **Features Used**:
  - ACID transactions
  - Foreign key constraints
  - Indexes for performance
  - JSON support for flexible data
  - Full-text search
  - Triggers for automation

### Data Backup Strategy
- Automated daily backups (on your server)
- Point-in-time recovery capability
- Backup encryption
- Multiple backup locations
- Backup verification procedures

## Security Architecture

### Authentication
- JWT (JSON Web Tokens)
- Access tokens (15 minutes expiration)
- Refresh tokens (7 days expiration)
- Token rotation on refresh
- Revocation list for logout

### Authorization
- Role-Based Access Control (RBAC)
- Resource-level permissions
- Action-based permissions
- Hierarchical roles

**Default Roles:**
1. **Admin**: Full system access
2. **Accountant**: Accounting and reporting features
3. **Sales Manager**: Invoicing and customer management
4. **Inventory Manager**: Inventory and stock management
5. **Viewer**: Read-only access to reports
6. **User**: Basic access to own invoices/expenses

### Data Security
- TLS 1.3 for all data in transit
- AES-256 encryption at rest for sensitive data
- Field-level encryption for PII
- Password hashing (bcrypt)
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- XSS protection

### Audit & Compliance
- Complete audit trail of all actions
- User activity logging
- Data modification history
- Compliance report generation
- Regulatory documentation

## API Architecture

### REST API Standards
- RESTful design principles
- Consistent endpoint structure
- Proper HTTP status codes
- JSON request/response format
- Comprehensive API documentation

### API Versioning
- URL-based versioning (/api/v1, /api/v2)
- Backward compatibility maintained
- Deprecation notices in headers

### Rate Limiting
- Per-user rate limits
- Per-IP rate limits
- Endpoint-specific limits
- Graceful error responses

## Deployment Architecture

### Containerization
- Docker containers for all services
- Docker Compose for local development
- Container orchestration ready (Kubernetes)

### Infrastructure
**Minimum Requirements:**
- 2GB RAM
- 2 CPU cores
- 20GB storage
- Stable internet connection

**Recommended Setup:**
- 4GB+ RAM
- 4+ CPU cores
- 100GB+ SSD storage
- Redundant internet connection

### Deployment Options
1. **Self-Hosted VPS**: DigitalOcean, Linode, AWS EC2, etc.
2. **Dedicated Server**: Your own physical server
3. **On-Premises**: Your business location
4. **Hybrid**: Local + cloud backup

## Scalability Considerations

### Horizontal Scaling
- Stateless API servers (multiple instances)
- Load balancing (nginx, HAProxy)
- Database read replicas
- Caching layer (Redis)

### Vertical Scaling
- Database optimization
- Query optimization
- Index tuning
- Connection pooling

## Monitoring & Observability

### Metrics
- API response times
- Database query performance
- System resource usage
- Error rates
- User activity

### Logging
- Centralized log management
- Log retention policies
- Log analysis
- Alert triggers

### Health Checks
- API health endpoints
- Database connectivity checks
- Service availability monitoring
- Automated alerts

## Disaster Recovery

### Backup Strategy
- Daily database backups
- Weekly full system backups
- Monthly archive backups
- Off-site backup copies
- Backup verification tests

### Recovery Procedures
- Documented recovery steps
- Regular recovery testing
- RTO: 1 hour
- RPO: 24 hours

## Development Workflow

### Version Control
- Git-based workflow
- Feature branches
- Code review process
- Semantic versioning

### CI/CD Pipeline
- Automated testing
- Code quality checks
- Security scanning
- Automated deployment

### Testing Strategy
- Unit tests (>80% coverage)
- Integration tests
- End-to-end tests
- Performance tests
- Security tests

---

**Your Complete Intellectual Property - Fully Under Your Control**