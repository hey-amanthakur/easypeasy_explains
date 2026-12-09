#!/bin/sh
set -e
mkdir -p /app/apps/api/data
npx prisma db push --skip-generate
exec node dist/main.js
