# Kwacha Books - Complete Installation Guide

## System Requirements

- Docker 20.10+
- Docker Compose 2.0+
- At least 2GB RAM
- At least 10GB disk space
- Linux, macOS, or Windows with WSL2

## Quick Start (3 Steps)

### Step 1: Clone the Repository

```bash
git clone https://github.com/msc-020-22/kwacha-books-.git
cd kwacha-books-
```

### Step 2: Make Scripts Executable

```bash
chmod +x install.sh start.sh stop.sh
```

### Step 3: Run Installation

```bash
./install.sh
```

The installation script will:
- Check Docker and Docker Compose installation
- Create environment configuration
- Build Docker images
- Start all services
- Display access information

## Access Your Platform

After successful installation:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Health**: http://localhost:5000/api/health

### Default Login Credentials

```
Email: admin@kwachabooks.local
Password: KwachaBooks@2026
```

⚠️ **IMPORTANT**: Change the default password immediately after first login!

## Manual Installation (Without Docker)

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm 9+

### Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your database credentials
# Then run migrations
npm run migrate

# Start backend
npm run dev
```

### Setup Frontend (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start frontend
npm start
```

## Common Commands

### Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# View backend logs
docker-compose logs -f backend

# View frontend logs
docker-compose logs -f frontend

# View database logs
docker-compose logs -f postgres

# Restart all services
docker-compose restart

# Rebuild images
docker-compose build --no-cache
```

### Database Management

```bash
# Connect to database
docker-compose exec postgres psql -U kwacha_user -d kwacha_books

# Backup database
docker-compose exec postgres pg_dump -U kwacha_user -d kwacha_books > backup.sql

# Restore database
docker-compose exec -T postgres psql -U kwacha_user -d kwacha_books < backup.sql
```

## Configuration

### Environment Variables

Edit `.env` file to configure:

```env
# Database
POSTGRES_USER=kwacha_user
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=kwacha_books

# JWT
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRATION=15m

# Encryption
ENCRYPTION_KEY=your_32_character_key

# URLs
FRONTEND_URL=http://localhost:3000
API_BASE_URL=http://localhost:5000
```

## Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

```bash
# Find process using the port
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or change port in docker-compose.yml
```

### Database Connection Error

```bash
# Check if postgres is running
docker-compose ps

# Check postgres logs
docker-compose logs postgres

# Restart postgres
docker-compose restart postgres
```

### Backend Not Starting

```bash
# Check backend logs
docker-compose logs backend

# Rebuild backend
docker-compose build --no-cache backend

# Restart backend
docker-compose restart backend
```

### Frontend Not Loading

```bash
# Clear browser cache
# Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

# Check frontend logs
docker-compose logs frontend

# Rebuild frontend
docker-compose build --no-cache frontend
```

## Backup and Restore

### Backup Data

```bash
# Backup database
./backup.sh

# This creates backup.sql with all data
```

### Restore Data

```bash
# Restore from backup
./restore.sh
```

## Production Deployment

### For AWS/DigitalOcean/VPS

1. **Update .env with secure values**
   - Use strong passwords
   - Generate secure JWT_SECRET and ENCRYPTION_KEY

2. **Use environment-specific settings**
   ```bash
   NODE_ENV=production
   ```

3. **Set up SSL/TLS**
   - Obtain SSL certificate
   - Update nginx configuration
   - Set HTTPS URLs in config

4. **Configure backups**
   - Automated daily database backups
   - Store backups securely

5. **Set up monitoring**
   - Monitor disk space
   - Monitor CPU and memory
   - Set up log rotation

6. **Security hardening**
   - Change default passwords
   - Disable public SSH access
   - Set up firewall rules
   - Enable 2FA for admin accounts

## Upgrade Guide

### Upgrade to Latest Version

```bash
# Pull latest code
git pull origin main

# Rebuild images
docker-compose build

# Stop and restart services
docker-compose down
docker-compose up -d
```

## Support & Documentation

- **User Guide**: See USER_GUIDE.md
- **API Documentation**: See API_DOCUMENTATION.md
- **Developer Guide**: See DEVELOPER_GUIDE.md
- **Architecture**: See ARCHITECTURE.md

## License

Kwacha Books™ - Proprietary Software

You own all intellectual property rights to this software.

---

**Your Kwacha Books instance is fully under your control.**
**All data is stored on your servers. You own everything.**

🇲🇼 Built for Malawian Entrepreneurs
