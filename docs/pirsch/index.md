---
title: Pirsch Analytics
summary: A German, cookieless web analytics service hosted at Hetzner that counts visitors with a daily-salted hash and, unusually, recommends sending page views from your server rather than a script.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/
  - https://docs.pirsch.io/privacy
  - https://docs.pirsch.io/get-started/backend-integration
  - https://docs.pirsch.io/get-started/statistics
  - https://docs.pirsch.io/faq
  - https://pirsch.io/about-us
  - https://pirsch.io/pricing
  - https://github.com/pirsch-analytics/pirsch
---

Pirsch is a hosted analytics service from Emvi Software GmbH in Germany, with data on Hetzner servers. It records page views, events, conversion goals, funnels and UTM campaigns without cookies. Its core is an open-source Go library (AGPL v3). Plans start at [[fact:pirsch#plans_from]].

## How it counts people

For each hit, Pirsch hashes the visitor's IP address, user agent and a salt that differs per website and rotates daily. The IP address is never stored. A visitor is unique within 24 hours, and a session ends after [[fact:pirsch#session_timeout]] without activity. As with other daily-hash tools, weekly and monthly visitor totals count returning people again on each day.

## Script or server

Pirsch supports both, and its docs call the **server-side integration** the recommended one: your backend sends each page view to the API with the visitor's IP and headers, so ad blockers cannot stop it and no JavaScript is loaded. The JavaScript snippet is easier and is needed for things only the browser knows, such as screen size, outbound clicks and downloads. See [Install](doc:pirsch/setup/install) and [server-side](doc:pirsch/setup/server-side).

## Who it suits

- Sites that want consent-free analytics run by an EU company on EU-owned hosting.
- Server-rendered sites and APIs that want complete counts without a script.
- Agencies: rollup views work on any plan, and teams and custom domains come with Pirsch Plus.

## When to use something else

- **You want to self-host for free.** The service is not open source as a whole; self-hosting requires a paid Enterprise license. Only the Go library is open.
- **You need cross-day user analysis**: retention, cohorts, logged-in journeys. Visitors reset every 24 hours.
- **Your site is behind a CDN or rewrite proxy that hides the visitor's IP.** Pirsch blocks most data-center IPs, so badly proxied traffic is dropped; you need its own proxy or a Cloudflare Worker.
- **You need ad-platform audiences or conversion exports.**

Pirsch's docs are also available as Markdown by adding `.md` to any page path, which helps when feeding them to tools.
