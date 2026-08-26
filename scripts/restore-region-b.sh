#!/bin/bash

set -e

BACKUP="$1"

if [ -z "$BACKUP" ]; then
    echo "Usage: ./scripts/restore-region-b.sh <backup.sql>"
    exit 1
fi

docker exec -i region-b-db \
  psql -U druser -d disaster_recovery < "$BACKUP"

echo "Region B database restored successfully."
