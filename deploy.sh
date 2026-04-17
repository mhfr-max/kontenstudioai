#!/usr/bin/env bash
set -euo pipefail

# ─── Config ───────────────────────────────────────────────────────────────────
VPS_USER="ubuntu"
VPS_HOST="43.153.199.141"
VPS_PORT="2269"
VPS_KEY="$HOME/Downloads/projekcuan.pem"
APP_DIR="/www/wwwroot/kontenstudioai.site"
STANDALONE="$APP_DIR/.next/standalone"

SSH="ssh -p $VPS_PORT -i $VPS_KEY $VPS_USER@$VPS_HOST"
SSH_OPTS="-p $VPS_PORT -i $VPS_KEY"

# ─── 1. Build lokal ──────────────────────────────────────────────────────────
echo "→ Build Next.js lokal..."
npm run build

# ─── 2. Sync build output ke VPS ─────────────────────────────────────────────
echo "→ Sync standalone ke VPS..."
rsync -avz --delete -e "ssh $SSH_OPTS" --rsync-path="sudo rsync" \
  .next/standalone/ "$VPS_USER@$VPS_HOST:$STANDALONE/"

echo "→ Sync static assets..."
rsync -avz --delete -e "ssh $SSH_OPTS" --rsync-path="sudo rsync" \
  .next/static/ "$VPS_USER@$VPS_HOST:$STANDALONE/.next/static/"

echo "→ Sync public folder..."
rsync -avz --delete -e "ssh $SSH_OPTS" --rsync-path="sudo rsync" \
  public/ "$VPS_USER@$VPS_HOST:$STANDALONE/public/"

# Copy .env dari VPS (bukan lokal) ke standalone
echo "→ Copy .env di VPS..."
$SSH "sudo cp $APP_DIR/.env $STANDALONE/.env 2>/dev/null || true"

# ─── 3. Clear caches & Restart PM2 ────────────────────────────────────────────
echo "→ Clear caches & restart PM2..."
$SSH "
  sudo rm -rf $STANDALONE/.next/cache 2>/dev/null || true
  sudo rm -rf /www/server/nginx/proxy_cache_dir/* 2>/dev/null || true
  sudo nginx -s reload 2>/dev/null || true
  if sudo pm2 describe kontenstudioai > /dev/null 2>&1; then
    sudo pm2 restart kontenstudioai
  else
    sudo pm2 start $STANDALONE/server.js \
      --name kontenstudioai \
      --cwd $STANDALONE
  fi
  sudo pm2 save
"

# ─── 4. Purge Cloudflare cache ────────────────────────────────────────────────
if [[ -n "${CF_ZONE_ID:-}" && -n "${CF_API_TOKEN:-}" ]]; then
  echo "→ Purge Cloudflare cache..."
  cf_response=$(curl -s -X POST \
    "https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/purge_cache" \
    -H "Authorization: Bearer ${CF_API_TOKEN}" \
    -H "Content-Type: application/json" \
    --data '{"purge_everything":true}')

  if echo "$cf_response" | grep -q '"success":true'; then
    echo "  ✓ Cloudflare cache purged"
  else
    echo "  ⚠ Cloudflare purge failed: $cf_response"
  fi
else
  echo "→ Skip Cloudflare purge (set CF_ZONE_ID & CF_API_TOKEN to enable)"
fi

echo ""
echo "✓ Deploy selesai → https://kontenstudioai.site"
