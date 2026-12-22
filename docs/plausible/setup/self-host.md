---
title: Self-hosting (Community Edition)
summary: Plausible Community Edition is the AGPL code run with Docker Compose on your own server with about 2 GB of RAM, released twice a year and without funnels, journeys, revenue goals, SSO or support. Versions v2.1.0 to v3.2.1 have a remote code execution hole.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/plausible/analytics/releases.atom
    quotes:
      - "v3.2.2</id> <updated>2026-11-23T17:07:28Z</updated>"
      - "All deployments of Plausible Community Edition running v2.1.0 up to and including v3.2.1."
      - "fixes a remote code execution vulnerability"
      - "Exploiting it requires a Plugins API token."
      - "anyone who signs up can do the same for their own site if registration is open"
      - "or revoke Plugins API tokens you"
      - "in your reverse proxy (this breaks the WordPress plugin integration)"
      - "Needed because Clickhouse profile settings in the"
  - url: https://github.com/plausible/community-edition/blob/HEAD/README.md
    quotes:
      - "must be installed on your machine"
      - "must support **SSE 4.2** or **NEON** instruction set or higher (required by ClickHouse)"
      - "At least **2 GB of RAM** is recommended for running ClickHouse and Plausible without fear of OOMs."
      - "git clone -b v3.2.2 --single-branch https://github.com/plausible/community-edition plausible-ce"
      - "is set to at least a **64-byte** string"
      - "Setting `HTTP_PORT=80` and `HTTPS_PORT=443` enables automatic Let's Encrypt TLS certificate issuance."
      - "The domain must have a DNS entry pointing to your server"
      - "Visit your instance at `$BASE_URL` and create the first user."
  - url: https://plausible.io/self-hosted-web-analytics
    quotes:
      - "It’s a long term release published twice per year"
      - "Marketing funnels, user journeys, ecommerce revenue goals, SSO and sites API are not available"
      - "You can export and import data to and from the cloud. The Data Studio Connector is not available."
      - "Basic bot filtering that targets the most common non-human traffic based on the User-Agent header and referrer spam domains."
      - "Self-hosting is community supported only."
      - "On a self-hosted instance that fix only protects you once you apply the release yourself"
      - "GNU Affero General Public License Version 3 (AGPLv3) or any later version"
      - "You never have to pay any fees to us."
      - "to help support the project’s long-term sustainability"
  - url: https://plausible.io/blog/community-edition
    quotes:
      - "we’ve already decided to release custom properties (another business feature in the cloud) as part of the Plausible CE"
order: 6
---

Community Edition (CE) is the self-hosted release of Plausible's open-source code, under the AGPL v3. You pay Plausible nothing; you pay for the server and do the work.[^3] The current release is [[fact:plausible#ce_version]].[^1]

## Upgrade to v3.2.2 now

Every version from v2.1.0 to v3.2.1 lets someone with a Plugins API token run code on your server. Site owners, admins and editors can create such a token, and if registration is open, so can any stranger who signs up. If you cannot upgrade today, block `/api/plugins/` in your reverse proxy, which also breaks the WordPress plugin's connection, or revoke the Plugins API tokens you do not need in the site settings.[^1]

## What you need

- A server with Docker and Docker Compose.
- A CPU with SSE 4.2 or NEON instructions, which ClickHouse (the events database) requires.
- At least 2 GB of RAM, so that nothing is killed for lack of memory.
- A domain pointing at the server, for the automatic Let's Encrypt certificate.[^2]

## Install, in outline

These steps follow the project's README.[^2] We have not run them.

1. Clone `plausible/community-edition` at the release tag: `git clone -b v3.2.2 --single-branch https://github.com/plausible/community-edition plausible-ce`.
2. Create `.env` with `BASE_URL` (your public address) and `SECRET_KEY_BASE` (at least 64 bytes, for example from `openssl rand -base64 48`).
3. Set `HTTP_PORT=80` and `HTTPS_PORT=443` in `.env` and publish those ports in `compose.override.yml`. Behind your own reverse proxy, choose other values.
4. Run `docker compose up -d`, open `BASE_URL` and create the first user.

Then copy the snippet from your own instance and [install it](doc:plausible/setup/install).

Keep your changes in `.env` and `compose.override.yml`. Some upgrades change the repository's own files, as v3.2.0 did for ClickHouse,[^1] so changing only the image version is not always enough.

## What is different from Cloud

| | CE |
|---|---|
| Releases | A long-term release twice a year[^3] |
| Funnels, user journeys, revenue goals, SSO, Sites API | Not available[^3] |
| Data Studio connector | Not available[^3] |
| Custom properties (a Business feature on Cloud) | Included[^4] |
| Import and export | Yes, including to and from Cloud[^3] |
| Bot filtering | User agents and spam referrers only. Cloud also drops data-center traffic, so expect more bots in your numbers[^3] |
| Support | Community only[^3] |

Plausible fixes security issues on Cloud first and then ships a release, so your instance stays exposed until you upgrade.[^3] Subscribe to the GitHub releases, and keep tested backups of its databases.

## When it makes sense

Self-host if the data must stay on your own infrastructure or the cost of Cloud at your traffic is a real problem, and someone on your team will own upgrades. If you want premium features without paying, CE is not that: they are left out on purpose to fund the project.[^3]
