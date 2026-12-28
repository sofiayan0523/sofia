#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${CLOUDFLARE_ACCOUNT_ID:-}" || -z "${CLOUDFLARE_API_TOKEN:-}" ]]; then
  echo "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required." >&2
  exit 2
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SQL="$(cat "$SCRIPT_DIR/query-weekly.sql")"

curl --fail-with-body \
  "https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/analytics_engine/sql" \
  --header "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" \
  --data "$SQL"
