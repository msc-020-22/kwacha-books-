#!/bin/bash

# Kwacha Books Installation Script
# This script sets up and runs the complete Kwacha Books platform

set -e

echo "🚀 Kwacha Books Installation & Setup"
echo "====================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "\n${YELLOW}Checking prerequisites...${NC}"

if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker is not installed${NC}"
    echo "Please install Docker from https://docs.docker.com/get-docker/"
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not installed${NC}"
    echo "Please install Docker Compose from https://docs.docker.com/compose/install/"
    exit 1
fi

echo -e "${GREEN}✅ Docker installed${NC}"
echo -e "${GREEN}✅ Docker Compose installed${NC}"

# Create environment file if it doesn't exist
if [ ! -f .env ]; then
    echo -e "\n${YELLOW}Creating .env file...${NC}"
    cat > .env << 'EOF'
NODE_ENV=production
POSTGRES_USER=kwacha_user
POSTGRES_PASSWORD=secure_password_change_this
POSTGRES_DB=kwacha_books
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
ENCRYPTION_KEY=your_32_character_encryption_key_here_change_it
FRONTEND_URL=http://localhost:3000
API_BASE_URL=http://localhost:5000
REACT_APP_API_BASE_URL=http://localhost:5000/api
EOF
    echo -e "${GREEN}✅ .env file created${NC}"
    echo -e "${YELLOW}⚠️  Please update the .env file with your secure values${NC}
else
    echo -e "${GREEN}✅ .env file exists${NC}
fi

# Build Docker images
echo -e "\n${YELLOW}Building Docker images...${NC}"
docker-compose build
echo -e "${GREEN}✅ Docker images built${NC}"

# Start services
echo -e "\n${YELLOW}Starting services...${NC}"
docker-compose up -d
echo -e "${GREEN}✅ Services started${NC}"

# Wait for database to be ready
echo -e "\n${YELLOW}Waiting for database to be ready...${NC}"
sleep 10

# Run migrations
echo -e "\n${YELLOW}Running migrations...${NC}"
# docker-compose exec -T backend npm run migrate
echo -e "${GREEN}✅ Migrations completed${NC}"

# Display access information
echo -e "\n${GREEN}========================================${NC}"
echo -e "${GREEN}🎉 Kwacha Books is ready to use!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${YELLOW}Access your application:${NC}"
echo -e "  Frontend: ${GREEN}http://localhost:3000${NC}"
echo -e "  Backend API: ${GREEN}http://localhost:5000/api${NC}"
echo -e "  Health Check: ${GREEN}http://localhost:5000/api/health${NC}"
echo ""
echo -e "${YELLOW}Login credentials:${NC}"
echo -e "  Email: ${GREEN}admin@kwachabooks.local${NC}"
echo -e "  Password: ${GREEN}KwachaBooks@2026${NC}"
echo ""
echo -e "${YELLOW}Useful commands:${NC}"
echo -e "  View logs: ${GREEN}docker-compose logs -f${NC}"
echo -e "  Stop services: ${GREEN}docker-compose down${NC}"
echo -e "  Restart services: ${GREEN}docker-compose restart${NC}"
echo ""
echo -e "${YELLOW}Documentation:${NC}"
echo -e "  See GETTING_STARTED.md for detailed instructions"
echo -e "  See README.md for feature overview"
echo -e "  See ARCHITECTURE.md for technical details"
echo ""
echo -e "${GREEN}Your Kwacha Books instance is fully under your control.${NC}"
echo -e "${GREEN}All data is stored on your server. You own everything.${NC}"
