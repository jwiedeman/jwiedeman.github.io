---
title: Fathom Analytics
summary: A paid, closed-source, cookieless analytics service from Canada; one script, one dashboard, every feature on every plan, and visitors counted by a daily-salted hash that resets each day.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/about
  - https://usefathom.com/pricing
  - https://usefathom.com/terms
  - https://usefathom.com/docs/troubleshooting/hashes-salts
  - https://usefathom.com/docs/troubleshooting/cookies
  - https://usefathom.com/docs/script/eu-isolation
  - https://usefathom.com/docs/troubleshooting/differences
---

Fathom is a hosted web analytics service built as a simpler, privacy-first alternative to Google Analytics. A deferred script sends page views and events; the dashboard shows visitors, pages, referrers, campaigns, locations, devices and event conversions in real time. It sets no cookies. Fathom is run by Jack Ellis from Canada; the contracting company is Conva Ventures Inc. Plans start at [[fact:fathom-analytics#plans_from]].

## How it counts people

Fathom combines request details (IP address and user agent) with the site's identity and a salt that rotates at midnight UTC, and hashes the result with SHA-256. The same person gets a different signature on each site and each day. Fathom describes the IP address and user agent as personal data it processes on your behalf to build that signature.

As with any daily-hash design, unique visitors are unique per day: someone who visits on three days is three visitors in a weekly total, and there are no returning-visitor or cross-device reports.

## Data location

Visitors from the EU, the UK, Iceland, Liechtenstein, Norway and Switzerland are routed to and processed on servers in the EU (Falkenstein, Helsinki and Nuremberg); everyone else is processed in the US. A separate script address routes all traffic through the EU. Fathom itself is a Canadian company, which matters if your policy requires an EU vendor.

## Who it suits

- Sites that want traffic and conversion numbers without an analytics cookie banner.
- Agencies and companies with many sites: every plan includes [[fact:fathom-analytics#sites_included]] sites and unlimited team members.
- Teams that want a dashboard anyone can read and a support team to ask, rather than a server to run.

## When to use something else

- **You want to self-host.** Fathom's current product is cloud-only and its code is not public. Fathom began as an open-source project, still on GitHub as Fathom Lite, but that is not the service sold today.
- **You need server-side or app collection.** Fathom's API manages sites and events and reads reports; it has no documented endpoint for sending page views or events.
- **You need custom properties or user-level analysis.** Events have a name and an optional value, nothing more. There is no user ID and no cohort analysis.
- **You need ad-platform integration.** There are no audiences or conversion exports.

Start with [installing the script](doc:fathom-analytics/setup/install).
