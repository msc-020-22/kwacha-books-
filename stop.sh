#!/bin/bash

# Stop script

echo "🛑 Stopping Kwacha Books..."

# Stop Docker containers
docker-compose down

echo "✅ Kwacha Books stopped"
