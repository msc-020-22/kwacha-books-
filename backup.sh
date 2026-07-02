#!/bin/bash

# Backup script for Kwacha Books database

echo "🔄 Starting database backup..."

BACKUP_DIR="./backups"
BACKUP_FILE="$BACKUP_DIR/backup_$(date +%Y%m%d_%H%M%S).sql"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Backup database
docker-compose exec -T postgres pg_dump -U kwacha_user -d kwacha_books > $BACKUP_FILE

if [ $? -eq 0 ]; then
    echo "✅ Backup completed successfully"
    echo "📁 Backup location: $BACKUP_FILE"
    echo "📊 Backup size: $(du -h $BACKUP_FILE | cut -f1)"
else
    echo "❌ Backup failed"
    exit 1
fi

# Keep only last 7 backups
echo "🗑️  Cleaning old backups..."
ls -t $BACKUP_DIR/*.sql | tail -n +8 | xargs -r rm
echo "✅ Cleanup completed"
