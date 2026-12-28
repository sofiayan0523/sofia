# Cloudflare AI Bot Counter

> Status: Worker was deployed to `sofiayan.cc/*` on 2026-06-08. The extended path list below is **not deployed**; merging to `main` does not deploy the Worker.
> Updated: 2026-12-28

## Decision

Use a Cloudflare Worker route in front of `sofiayan.cc/*` and write known AI bot requests to Workers Analytics Engine dataset `sofia_bot_traffic`.

This is now the preferred path because live headers for `https://sofiayan.cc/` and `https://sofiayan.cc/robots.txt` show `server: cloudflare` and `cf-ray`, so the hostname is in the Cloudflare request path.

## Why This Shape

GA4 and Cloudflare Web Analytics browser beacons cannot reliably count AI crawlers because crawlers usually fetch HTML without running client-side JavaScript.

The Worker runs at the Cloudflare request layer, detects known AI bot `User-Agent` values, writes one Analytics Engine datapoint per matched request, then passes the request through to the existing GitHub Pages origin.

## Source Evidence

Official Cloudflare docs used for this implementation:

- Workers Analytics Engine provides a Worker write API and SQL API for querying custom datapoints: <https://developers.cloudflare.com/analytics/analytics-engine/>
- Analytics Engine datapoints use `blobs`, `doubles`, and `indexes`: <https://developers.cloudflare.com/workers/examples/analytics-engine/>
- Analytics Engine SQL API endpoint: `https://api.cloudflare.com/client/v4/accounts/<account_id>/analytics_engine/sql`: <https://developers.cloudflare.com/analytics/analytics-engine/sql-api/>
- Worker routes execute on matching Cloudflare URL patterns and require a proxied DNS record: <https://developers.cloudflare.com/workers/configuration/routing/routes/>
- Wrangler config should be treated as source of truth: <https://developers.cloudflare.com/workers/wrangler/configuration/>

## Files

```text
cloudflare/bot-counter/
├── src/index.js              # Worker code
├── wrangler.example.jsonc    # safe example config; no production route enabled
├── query-weekly.sql          # Analytics Engine weekly aggregate query
├── query-weekly.sh           # SQL API wrapper; requires env vars
└── smoke-test.mjs            # local unit smoke test
```

## Dataset Schema

Dataset: `sofia_bot_traffic`

| Analytics Engine field | Meaning |
|---|---|
| `blob1` | bot name, e.g. `GPTBot` |
| `blob2` | request path |
| `blob3` | truncated User-Agent |
| `blob4` | Cloudflare country code or `unknown` |
| `double1` | count increment, always `1` |
| `index1` | hostname, e.g. `sofiayan.cc` |

## Counted Paths

The Worker only records high-signal paths:

- `/`
- `/robots.txt`
- `/llms.txt`
- `/agent.json`
- `/.well-known/agent.json`
- `/blog/*`
- `/work/*`, `/speaker/*`, `/about/*`, `/ai-coworker-methodology/*` (added 2026-12-28, pending deployment)

It intentionally skips static image and asset paths to avoid noisy bot traffic and unnecessary cardinality.

## Known Bot Families

Current detector includes:

- GPTBot
- ChatGPT-User
- OAI-SearchBot
- ClaudeBot
- Claude-User
- PerplexityBot
- Perplexity-User
- Google-Extended
- Googlebot
- Bingbot
- Applebot
- Bytespider
- CCBot
- anthropic-ai
- cohere-ai

## Deployment Preconditions

Do not deploy until all are true:

- `CLOUDFLARE_API_TOKEN` is configured outside the repo.
- `CLOUDFLARE_ACCOUNT_ID` is configured outside the repo.
- Cloudflare zone for `sofiayan.cc` is active.
- DNS record for `sofiayan.cc` is proxied.
- Analytics Engine dataset binding `SOFIA_BOT_TRAFFIC` can be created for dataset `sofia_bot_traffic`.
- Sofia has approved attaching a Worker route to `sofiayan.cc/*`.

## Local Verification

```bash
node cloudflare/bot-counter/smoke-test.mjs
```

Expected:

```text
Cloudflare bot counter smoke test passed
```

## Deployment Steps

1. Copy example config:

   ```bash
   cp cloudflare/bot-counter/wrangler.example.jsonc cloudflare/bot-counter/wrangler.jsonc
   ```

2. Uncomment the production route only after Sofia approves:

   ```jsonc
   "route": {
     "pattern": "sofiayan.cc/*",
     "zone_name": "sofiayan.cc"
   }
   ```

3. Deploy with Wrangler from the bot-counter directory:

   ```bash
   cd cloudflare/bot-counter
   npx wrangler deploy --config wrangler.jsonc
   ```

4. Send a synthetic request after deployment:

   ```bash
   curl -A "GPTBot/1.0" https://sofiayan.cc/robots.txt
   ```

5. Query Analytics Engine:

   ```bash
   ./query-weekly.sh
   ```

## Rollback

Disable or delete the Worker route in Cloudflare. The origin remains GitHub Pages; disabling the route should return serving to the existing Cloudflare-to-GitHub path.

## Weekly Report Integration

`scripts/weekly_traffic_report.py` should keep reporting AI bot counts as `_pending_` until `query-weekly.sh` returns at least one successful measured period.

Once available, map SQL rows to:

```json
{
  "status": "ok",
  "source": "cloudflare-workers-analytics-engine",
  "period": {"start": "YYYY-MM-DD", "end": "YYYY-MM-DD"},
  "data": [{"bot": "GPTBot", "path": "/blog/...", "country": "US", "count": 12}]
}
```
