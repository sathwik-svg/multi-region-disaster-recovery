#!/bin/bash

set -e

echo "======================================"
echo " MULTI-REGION DR TEST"
echo "======================================"

echo "Stopping Region A..."

START=$(date +%s%N)

docker stop region-a-app >/dev/null

echo "Waiting for failover..."

while true; do
    RESPONSE=$(curl -s http://localhost:8000/)

    if echo "$RESPONSE" | grep -q "region-b"; then
        END=$(date +%s%N)
        break
    fi

    sleep 0.2
done

RTO_MS=$(( (END - START) / 1000000 ))

echo
echo "FAILOVER SUCCESSFUL"
echo "Active Region: REGION-B"
echo "Measured RTO: ${RTO_MS} ms"

docker start region-a-app >/dev/null

echo "Region A recovery started."
echo "DR test complete."
