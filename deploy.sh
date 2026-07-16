#!/usr/bin/env bash
# Build the site and publish it to the Nginx web root.
# Usage: ./deploy.sh   (run from the project root on the server)
set -euo pipefail

WEB_ROOT="/var/www/4xm"

echo "[1/3] Building production bundle..."
npm run build

echo "[2/3] Publishing dist/ -> ${WEB_ROOT}"
sudo mkdir -p "${WEB_ROOT}"
sudo rsync -a --delete dist/ "${WEB_ROOT}/"
sudo chown -R www-data:www-data "${WEB_ROOT}"

echo "[3/3] Reloading Nginx..."
sudo nginx -t && sudo systemctl reload nginx

echo "Done. Site published to ${WEB_ROOT}."
