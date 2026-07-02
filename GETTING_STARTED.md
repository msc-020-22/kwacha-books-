# Kwacha Books - Getting Started Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org/))
- PostgreSQL 12+ ([download](https://www.postgresql.org/))
- Git ([download](https://git-scm.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/msc-020-22/kwacha-books-.git
cd kwacha-books-
```

### 2. Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your PostgreSQL credentials
# POSTGRES_HOST=localhost
# POSTGRES_USER=your_username
# POSTGRES_PASSWORD=your_password
# POSTGRES_DB=kwacha_books

# Run database migrations
npm run migrate

# Start the backend server
npm run dev
```

Backend will be available at: `http://localhost:5000`

### 3. Set Up Frontend (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start the development server
npm start
```

Frontend will be available at: `http://localhost:3000`

### 4. Access the Application

```
URL: http://localhost:3000
Default Admin Account:
Email: admin@kwachabooks.local
Password: KwachaBooks@2026
```

⚠️ **Important**: Change the default password immediately after first login!

---

## Installation (Detailed)

### Step 1: System Requirements

Check that you have the required versions:

```bash
# Check Node.js version
node --version  # Should be 18.0.0 or higher

# Check npm version
npm --version   # Should be 9.0.0 or higher

# Check PostgreSQL version
psql --version  # Should be 12 or higher
```

### Step 2: Create PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE kwacha_books;

# Create user (optional, for security)
CREATE USER kwacha_user WITH PASSWORD 'secure_password_here';
ALTER ROLE kwacha_user SET client_encoding TO 'utf8';
ALTER ROLE kwacha_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE kwacha_user SET default_transaction_deferrable TO on;
GRANT ALL PRIVILEGES ON DATABASE kwacha_books TO kwacha_user;

# Exit psql
\q
```

### Step 3: Backend Setup

```bash
cd backend

# Install all dependencies
npm install

# Create environment configuration
cat > .env << 'EOF'
# Server
NODE_ENV=development
PORT=5000
API_BASE_URL=http://localhost:5000

# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=kwacha_user
POSTGRES_PASSWORD=secure_password_here
POSTGRES_DB=kwacha_books

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRATION=15m
REFRESH_TOKEN_EXPIRATION=7d

# Encryption
ENCRYPTION_KEY=your_32_character_encryption_key_here

# Email (optional, for invoice sending)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=noreply@kwachabooks.local

# File Storage
FILE_STORAGE_PATH=./uploads
MAX_FILE_SIZE=10485760  # 10MB in bytes

# Application
APP_NAME="Kwacha Books"
APP_TIMEZONE=Africa/Blantyre
DEFAULT_CURRENCY=MWK
DEFAULT_LANGUAGE=en
EOF

# Run database migrations
npm run migrate

# Seed initial data (optional)
npm run seed

# Start development server
npm run dev
```

### Step 4: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create environment configuration
cat > .env << 'EOF'
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_APP_NAME=Kwacha Books
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=development
EOF

# Start development server
npm start
```

### Step 5: Verify Installation

**Test Backend:**
```bash
curl http://localhost:5000/api/health
# Should return: { "status": "ok" }
```

**Test Frontend:**
- Open http://localhost:3000 in your browser
- You should see the login page

---

## Docker Installation (Recommended for Production)

### Prerequisites
- Docker ([install](https://docs.docker.com/get-docker/))
- Docker Compose ([install](https://docs.docker.com/compose/install/))

### Step 1: Set Up Docker Environment

```bash
# Create docker environment file
cat > .env.docker << 'EOF'
POSTGRES_USER=kwacha_user
POSTGRES_PASSWORD=secure_password_here
POSTGRES_DB=kwacha_books
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
ENCRYPTION_KEY=your_32_character_encryption_key_here
NODE_ENV=production
EOF
```

### Step 2: Build and Run

```bash
# Build images
docker-compose build

# Start containers
docker-compose up -d

# Check status
docker-compose ps
```

### Step 3: Initialize Database

```bash
# Run migrations
docker-compose exec backend npm run migrate

# Seed initial data
docker-compose exec backend npm run seed
```

### Step 4: Access Application

```
Frontend: http://localhost:3000
Backend API: http://localhost:5000
PostgreSQL: localhost:5432
```

### Useful Docker Commands

```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down

# Restart services
docker-compose restart

# Remove volumes (WARNING: deletes data)
docker-compose down -v
```

---

## Initial Configuration

### 1. Login

Access http://localhost:3000 and login with:
- **Email**: admin@kwachabooks.local
- **Password**: KwachaBooks@2026

### 2. Change Admin Password

1. Click on Profile (top-right)
2. Select "Account Settings"
3. Click "Change Password"
4. Enter new secure password
5. Save changes

### 3. Configure Company Information

1. Go to Settings → Organization
2. Enter your business details:
   - Business Name
   - Registration Number
   - Tax ID (TIN)
   - Address
   - Phone & Email
   - Logo

### 4. Set Up Chart of Accounts

Default chart of accounts is pre-loaded. You can customize by:
1. Going to Accounting → Chart of Accounts
2. Editing existing accounts
3. Adding new accounts as needed

### 5. Configure Tax Settings

1. Go to Settings → Tax & Compliance
2. Set your VAT rate (Malawi: 16%)
3. Configure income tax brackets
4. Set deductible expense categories

### 6. Invite Users

1. Go to Settings → Users
2. Click "Invite User"
3. Enter email and select role
4. User receives invitation email
5. User creates password and joins

---

## First Steps

### 1. Add Your First Customer

1. Go to Invoicing → Customers
2. Click "Add Customer"
3. Enter customer details
4. Save

### 2. Create Your First Invoice

1. Go to Invoicing → Invoices
2. Click "New Invoice"
3. Select customer
4. Add line items
5. Review and send

### 3. Record Your First Expense

1. Go to Accounting → Expenses
2. Click "Add Expense"
3. Enter expense details
4. Upload receipt (optional)
5. Save

### 4. View Your Dashboard

Dashboard shows:
- Revenue overview
- Expense breakdown
- Outstanding invoices
- Cash flow summary
- Key metrics

---

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution:**
1. Verify PostgreSQL is running: `sudo systemctl status postgresql`
2. Check connection details in `.env`
3. Ensure database exists: `psql -l`
4. Restart backend service

### Port Already in Use

```
Error: listen EADDRINUSE :::5000
```

**Solution:**
```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>

# Or change port in .env
PORT=5001
```

### Module Not Found

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Permission Denied on Files

**Solution:**
```bash
# Fix file permissions
chmod 755 uploads/
chmod 644 uploads/*
```

---

## Next Steps

1. **Read Documentation**: Check `/docs/` directory
2. **API Exploration**: Visit http://localhost:5000/api/docs
3. **User Training**: Share user guide with your team
4. **Data Migration**: Import existing data
5. **Customization**: Modify to match your business

---

## Support

For issues or questions:
1. Check this guide's troubleshooting section
2. Review API documentation
3. Check developer guide for code-level issues
4. Contact your development team

---

**Your Kwacha Books instance is now running and ready to use!**

🇲🇼 Financial Management for Malawian Entrepreneurs