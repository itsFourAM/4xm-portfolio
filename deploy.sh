#!/usr/bin/env bash
# Build the site and publish it to the Nginx web root.
# Usage:  ./deploy.sh
set -euo pipefail

WEBROOT="/var/www/4xm"

echo "==> Building production bundle..."
npm run build

echo "==> Publishing to ${WEBROOT} ..."
sudo mkdir -p "${WEBROOT}"
sudo rm -rf "${WEBROOT:?}"/*
sudo cp -r dist/* "${WEBROOT}/"

echo "==> Fixing ownership/permissions..."
sudo chown -R www-data:www-data "${WEBROOT}"
sudo find "${WEBROOT}" -type d -exec chmod 755 {} \;
sudo find "${WEBROOT}" -type f -exec chmod 644 {} \;

echo "==> Done. Reloading Nginx..."
sudo nginx -t && sudo systemctl reload nginx
echo "==> Deployed."
