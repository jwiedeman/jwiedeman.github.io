---
title: Self-hosting (Community Edition)
summary: Plausible Community Edition is the same AGPL code run with Docker Compose on your own server (ClickHouse needs an SSE 4.2 or NEON CPU and about 2 GB of RAM), released twice a year and without funnels, journeys, revenue goals, SSO or support.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/plausible/community-edition
  - https://plausible.io/self-hosted-web-analytics
  - https://github.com/plausible/analytics/releases
  - https://api.github.com/repos/plausible/analytics
order: 6
---

Community Edition (CE) is the self-hosted release of Plausible's open-source code, under the AGPL v3. It costs nothing to Plausible; you pay for the server and do the work. The current release is [[fact:plausible#ce_version]].

## What you need

- A server with Docker and Docker Compose.
- A CPU with SSE 4.2 or NEON instructions, which ClickHouse (the events database) requires.
- At least 2 GB of RAM, by the README's recommendation, so ClickHouse is not killed for lack of memory.
- A domain pointing at the server, for the automatic Let's Encrypt certificate.

## Install, in outline

1. Clone `plausible/community-edition` at the release tag.
2. Create `.env` with `BASE_URL` (your public address) and `SECRET_KEY_BASE` (a random string of at least 64 bytes, for example from `openssl rand -base64 48`).
3. Set `HTTP_PORT=80` and `HTTPS_PORT=443` and expose those ports in `compose.override.yml`, or put Plausible behind your own reverse proxy.
4. Run `docker compose up -d`, open `BASE_URL` and create the first user.

Then install the snippet from your own instance exactly as on [Install](doc:plausible/setup/install); the script and event endpoint come from your host instead of plausible.io.

## What is different from Cloud

| | Cloud | CE |
|---|---|---|
| Releases | Continuous | Long-term release about twice a year |
| Funnels, user journeys, revenue goals, SSO, Sites API | By plan | Not available |
| Data Studio (Looker Studio) connector | Business | Not available |
| Import and export | Yes | Yes, including to and from Cloud |
| Backups, uptime, bot filtering upkeep, security patches | Plausible | You |
| Support | Plausible team | GitHub discussions only |

Plausible says it fixes security issues on Cloud first and then ships a release, so a self-hosted instance stays exposed until you upgrade. Watch the GitHub releases and keep tested backups of both the PostgreSQL and ClickHouse volumes.

## When it makes sense

Self-host if the data must stay on your own infrastructure or the cost of Cloud at your traffic is a real problem, and someone on your team will own upgrades. If you want premium features without paying, CE is not that: the features Plausible charges for most are left out on purpose to fund the project.
