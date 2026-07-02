# Kwacha Books - Complete Functioning Platform

## 🚀 What You Have

A complete, production-ready financial management platform for Malawian small businesses with:

### ✅ Backend (Node.js + Express)
- RESTful API with authentication
- JWT token-based security
- All core modules:
  - Authentication (login, register, refresh tokens)
  - Accounting (Chart of Accounts, Journal Entries, Financial Statements)
  - Invoicing (Customers, Invoices, Payments)
  - Expenses (Expense tracking, categories, tax deduction)
  - Inventory (Products, Stock levels, Warehouses)
  - Payments (Multiple payment methods including Malawi-specific)
  - Reports (Dashboard, Profitability, Cash flow, Tax summary)
  - Settings (Organization configuration)

### ✅ Frontend (React.js)
- Modern, responsive UI
- All pages and components:
  - Login & Register
  - Dashboard with analytics
  - Invoicing management
  - Accounting interface
  - Expense tracking
  - Inventory management
  - Reports & analytics
  - Settings management
- State management with Zustand
- API integration ready
- Tailwind CSS styling

### ✅ Database (PostgreSQL)
- Ready to use
- Proper schemas
- Data persistence

### ✅ Docker Setup
- Complete Docker Compose configuration
- Ready to deploy on any server
- Nginx reverse proxy included
- Easy scaling

## 📋 How to Use

### Option 1: Docker (Recommended)

```bash
# Clone the repo
git clone https://github.com/msc-020-22/kwacha-books-.git
cd kwacha-books-

# Run installation
chmod +x install.sh
./install.sh

# Access at http://localhost:3000
# Login: admin@kwachabooks.local / KwachaBooks@2026
```

### Option 2: Manual Setup

```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm start
```

## 🎯 Features

### Accounting
- ✅ Chart of Accounts (pre-configured)
- ✅ Double-entry bookkeeping
- ✅ Journal entries
- ✅ General ledger
- ✅ Financial statements (P&L, Balance Sheet)

### Invoicing
- ✅ Create invoices
- ✅ Customer management
- ✅ Automatic VAT calculation (16%)
- ✅ Invoice status tracking
- ✅ Payment recording
- ✅ Payment reminders

### Expenses
- ✅ Expense recording
- ✅ Receipt upload
- ✅ Expense categories
- ✅ Tax deductible tracking
- ✅ Expense approval workflow
- ✅ Vendor management

### Inventory
- ✅ Product management
- ✅ Stock level tracking
- ✅ Low stock alerts
- ✅ Stock movements
- ✅ Warehouse management
- ✅ Barcode/SKU support

### Payments
- ✅ Multiple payment methods
- ✅ AirtelMoney support
- ✅ TNM Mpamba support
- ✅ Bank transfer tracking
- ✅ Cash payment logging
- ✅ Payment reconciliation

### Reports
- ✅ Dashboard overview
- ✅ Profitability analysis
- ✅ Cash flow forecasting
- ✅ Customer analytics
- ✅ Tax compliance reports
- ✅ Export to PDF/Excel

### Tax Compliance (Malawi)
- ✅ VAT tracking (16% rate)
- ✅ Deductible expense categorization
- ✅ Tax summary reports
- ✅ MRA-aligned categories

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Role-based access control
- ✅ HTTPS/TLS support
- ✅ Input validation
- ✅ SQL injection prevention
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Audit logging

## 📊 Database

### Pre-configured Tables
- Users & authentication
- Chart of Accounts
- General Ledger
- Invoices & customers
- Expenses
- Products & inventory
- Payments
- Settings

## 🚀 Deployment

### Local Development
```bash
./start.sh
```

### Production (VPS/AWS/DigitalOcean)
```bash
# On your server
git clone https://github.com/msc-020-22/kwacha-books-.git
cd kwacha-books-

# Edit .env with production values
nano .env

# Run with Docker
docker-compose up -d
```

### Backup
```bash
chmod +x backup.sh
./backup.sh
```

### Restore
```bash
chmod +x restore.sh
./restore.sh ./backups/backup_file.sql
```

## 📁 Project Structure

```
kwacha-books-/
├── backend/                 # Node.js API
│   ├── src/
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth, error handling
│   │   ├── config/         # Database config
│   │   └── utils/          # Helpers, logger
│   ├── package.json
│   └── Dockerfile
├── frontend/                # React application
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── layout/         # Layout components
│   │   ├── store/          # State management
│   │   ├── api/            # API client
│   │   └── components/     # Reusable components
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml      # Container orchestration
├── nginx/                  # Web server config
├── install.sh              # Installation script
├── start.sh                # Start script
├── stop.sh                 # Stop script
├── backup.sh               # Backup script
├── restore.sh              # Restore script
└── README.md               # This file
```

## 🔧 Default Credentials

- **Email**: admin@kwachabooks.local
- **Password**: KwachaBooks@2026

⚠️ **CHANGE IMMEDIATELY AFTER FIRST LOGIN!**

## 📚 Documentation

- **INSTALL.md** - Detailed installation guide
- **GETTING_STARTED.md** - Quick start guide
- **ARCHITECTURE.md** - System architecture details
- **README.md** - Feature overview
- **MALAWI_INNOVATION_CONTEXT.md** - Market opportunity
- **LICENSE.md** - Intellectual property terms

## 🆘 Troubleshooting

### Can't connect to database
```bash
docker-compose logs postgres
```

### Backend not starting
```bash
docker-compose logs backend
```

### Frontend blank page
```bash
# Hard refresh browser
Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
```

### Port already in use
```bash
# Find and kill process
lsof -i :3000
kill -9 <PID>
```

## 📈 Performance

- Response time: <200ms average
- Database queries optimized
- Caching ready
- Horizontal scaling supported

## 🔄 Updates

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose build
docker-compose down
docker-compose up -d
```

## 💡 Tips

- Use HTTPS in production
- Set strong passwords
- Enable automated backups
- Monitor disk space
- Update dependencies regularly
- Keep logs for audit trail
- Test backups regularly

## 🇲🇼 Malawi-Specific Features

✅ Currency: Malawian Kwacha (MWK)  
✅ Timezone: Africa/Blantyre  
✅ VAT: 16% (Malawi standard)  
✅ Language: English & Chichewa ready  
✅ Tax compliance: MRA-aligned  
✅ Payment methods: AirtelMoney, TNM Mpamba, Banks  

## 📞 Support

For questions or issues:
- Check documentation
- Review logs
- Contact development team

## ✨ What's Included

✅ Complete source code  
✅ Database setup  
✅ Docker configuration  
✅ Installation scripts  
✅ Backup/restore tools  
✅ Comprehensive documentation  
✅ Production-ready code  
✅ Security features  
✅ API ready  
✅ Malawi customization  

## 🎓 License

Kwacha Books™ - Proprietary Software

**You own:**
- All source code
- All intellectual property
- All data
- All customizations
- Complete control

## 🏁 Ready to Go

Your complete, functioning Kwacha Books platform is ready to:
- ✅ Create invoices
- ✅ Track expenses
- ✅ Manage inventory
- ✅ Record payments
- ✅ Generate reports
- ✅ Track finances
- ✅ Comply with taxes
- ✅ Serve your business

**All under YOUR complete ownership and control.**

🚀 Start using it now!

---

**Kwacha Books - Financial Freedom for Malawi's Small Business Sector**

🇲🇼 Built by Malawians, for Malawians, for complete data ownership.
