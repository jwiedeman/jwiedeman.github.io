---
title: Self-hosting
summary: Run Umami with Docker Compose or from source on Node.js and PostgreSQL. Set APP_SECRET once and keep it, change the admin password, make sure Umami sees real visitor IPs, and stay on a patched version.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/install
    quotes:
      - "A server with Node.js version 20.19 or newer (22 LTS recommended)."
      - "Umami supports PostgreSQL (minimum v12.14) databases."
      - "We recommend configuring the PostgreSQL database to use the UTC timezone."
      - "The Compose file reads APP_SECRET from an .env file next to it and will not start without it."
      - "This will create a PostgreSQL database and start the Umami application on http://localhost:3000."
      - "The first time the build is run, it will create all the required database tables in your database."
      - "When using a prebuilt image, you need to provide your own database and set the DATABASE_URL and APP_SECRET environment variables."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/docker-compose.yml
    quotes:
      - "APP_SECRET: ${APP_SECRET:?Set APP_SECRET in your .env file}"
      - "POSTGRES_PASSWORD: umami"
      - "umami-db-data:/var/lib/postgresql/data"
      - "TWO_FACTOR_ENCRYPTION_KEY: replace-me-with-a-64-character-hex-string"
  - url: https://github.com/umami-software/umami/releases/tag/v3.0.0
    quotes:
      - "Umami v3 no longer supports MySQL as a database option, only PostgreSQL."
  - url: https://umami.is/docs/environment-variables
    quotes:
      - "The secret signs login tokens and is part of how anonymous session IDs are generated. If you set a new value, everyone is signed out. Visitors already seen in the current salt period are also counted as new sessions."
      - "set APP_SECRET to the exact value of your DATABASE_URL"
      - "TRUSTED_PROXIES# v3.5.0"
      - "HTTP header to check for the client's IP address."
      - "Without it, Umami uses the leftmost address in X-Forwarded-For or Forwarded, which a client can set to anything."
      - "Set this when requests pass through more than one proxy and Umami records an internal address (like 10.0.0.8) instead of the visitor's IP."
      - "By default bots are excluded from statistics. This disables checking for bots."
      - "Umami collects completely anonymous telemetry data in order to help improve the application."
      - "Use this if you want to host Umami under a subdirectory."
      - "Build time variables are only recognized during the build process. This also includes building custom Docker images."
      - "You can provide a comma-delimited list of IP addresses and CIDR ranges to exclude from data collection."
      - "Required before any user can enable 2FA."
      - "You can provide a comma-delimited list of autonomous system numbers (ASNs) to exclude from data collection."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/ip.ts
    quotes:
      - "'cf-connecting-ip', // Cloudflare"
      - "'x-real-ip', // Reverse proxy"
      - "'x-forwarded-for',"
  - url: https://umami.is/docs/login
    quotes:
      - "The first time you log in with the default password, Umami asks you to replace it before you can continue. This is required since v3.5.0."
  - url: https://umami.is/docs/updates
    quotes:
      - "docker compose up --force-recreate -d"
      - "Rebuild the project:"
      - "It runs automatically during pnpm build and when the Docker container starts."
      - "Umami no longer falls back to DATABASE_URL when APP_SECRET is missing, and will not start without it."
      - "Run ANALYZE to refresh them"
  - url: https://github.com/umami-software/umami/releases/tag/v3.0.2
    quotes:
      - "Nextjs/RSC critical vulnerability"
  - url: https://github.com/umami-software/umami/releases/tag/v3.0.3
    quotes:
      - "Patch release for the latest Next.js security issue."
  - url: https://github.com/umami-software/umami/releases/tag/v2.20.2
    quotes:
      - "Patch release for the latest Next.js security issue."
  - url: https://github.com/umami-software/umami/releases/tag/v3.5.1
    quotes:
      - "Bumped the Docker base image to Node 22.23.5 for the November Node.js security release. Rebuild or re-pull your images to pick this up."
      - "Added IGNORE_ASN to exclude traffic from specific networks"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content
    quotes:
      - "block insecure requests for all other resource types"
  - url: https://umami.is/docs/metric-definitions
    quotes:
      - "Location metrics are approximate and come from IP geolocation or location headers supplied by infrastructure providers."
      - "visitors with the same effective IP and User-Agent may be grouped together"
order: 2
---

You need [[fact:umami#requirements]].[^1] MySQL support ended with version 3, so ignore older guides that offer it.[^3]

## Docker Compose

1. Clone `umami-software/umami`.
2. Next to `docker-compose.yml`, create `.env` with `APP_SECRET=` and the output of `openssl rand -hex 32`. Compose will not start without it.[^1]
3. Run `docker compose up -d`. PostgreSQL and Umami start, with Umami on port 3000.[^1]
4. Log in as `admin` with password `umami` and choose a new password when asked. Versions before 3.5.0 did not ask,[^6] so check any older instance.
5. Put a reverse proxy with HTTPS in front. A browser will not load an `http://` tracker on an `https://` page.[^12]

The Compose file sets the database password to `umami` and keeps the data in one Docker volume.[^2] That is fine while the database port stays closed to the network. The volume is not a backup.

## From source

```bash
npm install -g pnpm
git clone https://github.com/umami-software/umami.git
cd umami
pnpm install
# create .env with DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/umami and APP_SECRET=RANDOM_VALUE
pnpm build
pnpm start
```

The first build creates the tables.[^1] Umami recommends a PostgreSQL server set to UTC.[^1] These are the documented steps; we did not run them.

## Make sure Umami sees the visitor's address

Umami tells visitors apart by IP address and user agent, and looks up their location from the IP address unless your CDN sends it in headers.[^13] If Umami sees your proxy's address instead, visitors with the same browser version merge.

It already reads the usual headers, including Cloudflare's `CF-Connecting-IP`, `X-Real-IP` and `X-Forwarded-For`,[^5] so the proxy only has to send one of them. Set `CLIENT_IP_HEADER` if yours uses another name. Behind more than one proxy, list your proxies in `TRUSTED_PROXIES` (v3.5.0 or later). Without that list Umami believes the leftmost address in `X-Forwarded-For`, which anyone can fake.[^4]

## Settings worth knowing

| Variable | Use |
|---|---|
| `APP_SECRET` | Signs logins and is part of every session ID. Changing it signs everyone out and counts current visitors again,[^4] so back it up with the database |
| `IGNORE_IP`, `IGNORE_ASN` | Leave out addresses or whole networks, such as a hosting company full of bots.[^4] `IGNORE_ASN` arrived in v3.5.1[^11] |
| `DISABLE_BOT_CHECK` | Count bots, which are left out by default[^4] |
| `DISABLE_TELEMETRY` | Stop the anonymous usage data Umami sends to its makers[^4] |
| `BASE_PATH` | Run under a subdirectory.[^4] Read only at build time,[^4] so the prebuilt image ignores it |
| `TWO_FACTOR_ENCRYPTION_KEY` | Needed for two-factor login.[^4] The Compose file has only a placeholder[^2] |

Session ID rotation is on [Privacy, consent and identity](doc:umami/setup/consent#how-long-one-browser-keeps-the-same-id), and renaming the script to get past block lists is on [Install](doc:umami/setup/install#ad-blockers).

## Updates

With Docker Compose, run `docker compose pull`, then `docker compose up --force-recreate -d`. From source, run `git pull`, `pnpm install` and `pnpm build`, then restart. Database migrations run by themselves,[^7] so back up PostgreSQL first.

**Do not leave old versions online.** A critical hole in Next.js, which Umami is built on, was fixed in v3.0.2,[^8] and a further one in v3.0.3[^9] and v2.20.2.[^10] Patches also come through the Docker base image,[^11] so pull new images even when you do not need the features.

**If you never set `APP_SECRET`**, version 3.5.0 will not start.[^7] Set it to the exact value of your `DATABASE_URL`. That is what older versions used, so logins and visitor counts carry on unbroken.[^4]

If dashboards are slow after a major upgrade, run `ANALYZE;` in PostgreSQL.[^7]
