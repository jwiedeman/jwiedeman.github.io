---
title: Self-hosting
summary: Run Umami with Docker Compose or from source on Node.js and PostgreSQL, set DATABASE_URL and APP_SECRET, change the default admin/umami password at first login, and update by pulling and rebuilding.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs/install
  - https://umami.is/docs/environment-variables
  - https://umami.is/docs/updates
  - https://umami.is/docs/login
  - https://umami.is/docs/faq
  - https://github.com/umami-software/umami/blob/master/src/lib/crypto.ts
order: 2
---

Self-hosted Umami needs [[fact:umami#requirements]]. PostgreSQL is the only supported database in the current docs; older guides that mention MySQL are out of date. Umami recommends running PostgreSQL in UTC.

## Docker Compose (simplest)

1. Clone `umami-software/umami`.
2. Create a `.env` next to `docker-compose.yml` with `APP_SECRET`, a random value such as the output of `openssl rand -hex 32`. Compose will not start without it.
3. Run `docker compose up -d`. This starts PostgreSQL and Umami on port 3000.
4. Log in with the [[fact:umami#default_login]].

Prebuilt images are at `docker.umami.is/umami-software/umami`. Put a reverse proxy with TLS in front, because the tracker must load over HTTPS on HTTPS sites.

## From source

```bash
git clone https://github.com/umami-software/umami.git
cd umami
pnpm install
# .env: DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/umami and APP_SECRET=RANDOM_VALUE
pnpm build
pnpm start
```

The first build creates the tables and the default admin account. Run it under a process manager such as PM2 so it restarts. These are Umami's documented steps; we did not run them.

## Settings worth knowing

| Variable | Use |
|---|---|
| `DATABASE_URL`, `APP_SECRET` | Required. Since v3.5.0 Umami will not start without `APP_SECRET` |
| `IGNORE_IP` | Addresses and CIDR ranges never recorded |
| `CLIENT_IP_HEADER`, `TRUSTED_PROXIES` | Where to read the visitor's real IP behind a proxy or CDN. Get this wrong and every visitor shares the proxy's IP |
| `SALT_ROTATION` | `day`, `week` or `month` (default) for how often session IDs change; any other string fixes the salt so they never rotate |
| `ENABLE_CLIENT_SALT` | Accept `data-salt` from the tracker |
| `TRACKER_SCRIPT_NAME`, `COLLECT_API_ENDPOINT` | Rename the script and collection route, to avoid block lists |
| `DISABLE_BOT_CHECK` | Count bots (they are excluded by default) |
| `DISABLE_TELEMETRY` | Stop Umami's anonymous usage telemetry |
| `REDIS_URL` | Cache for busier instances |

A fixed salt makes the session ID permanent for a browser and IP, which changes the privacy picture. Leave rotation on unless you have a reason.

## Updates

From source: `git pull`, `pnpm install`, `pnpm build`, restart. With Docker Compose: `docker compose pull` then `docker compose up --force-recreate -d`. Read the upgrade notes for major versions first; v3.5.0, for example, made `APP_SECRET` mandatory. Back up PostgreSQL before upgrading.

Data stays in your database indefinitely unless you delete it; see [data retention](doc:umami/admin/data-retention).
