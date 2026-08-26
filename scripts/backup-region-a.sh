#!/bin/bash

set -e

BACKUP_DIR="$(dirname "$0")/backups"
mkdir -p "$BACKUP_DIR"

TIMESTAMP=$(date +"%Y%m%d-%H%M%S")
FILE="$BACKUP_DIR/region-a-$TIMESTAMP.sql"

docker exec region-a-db \
  pg_dump -U druser -d disaster_recovery > "$FILE"

echo "Backup created:"
echo "$FILE"
