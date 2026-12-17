---
title: Umami
summary: MIT-licensed, cookieless web analytics with product features (funnels, retention, revenue, replays) that you self-host free on PostgreSQL or use as Umami Cloud, which has a free tier.
status: reviewed
checked: 2026-12-16
sources:
  - https://umami.is/docs
  - https://umami.is/docs/cloud
  - https://umami.is/docs/faq
  - https://umami.is/pricing
  - https://umami.is/privacy
  - https://github.com/umami-software/umami
---

Umami is an open-source analytics application by Umami Software, Inc. A small script records page views and events without cookies; the dashboard covers traffic, sources, pages, locations and devices, and goes further than most cookieless tools with funnels, journeys, retention, cohorts, revenue, attribution, session replays and heatmaps. The code is MIT-licensed; the current release is [[fact:umami#latest_version]].

## How it counts people

The server builds a session ID by hashing the website ID, the visitor's IP address, user agent and a salt. By default the salt changes every month ([[fact:umami#salt_rotation_default]]), so the same browser keeps one session ID for the calendar month and then gets a new one. A visit inside that session ends after 30 minutes without activity. Self-hosters can rotate daily or weekly instead, and Cloud users can add a client salt.

That monthly window is longer than Plausible's or Fathom's daily one, so returning visitors and retention within a month are visible. It also means the identifier lasts longer, which matters for your privacy assessment. If your site knows who is logged in, a [Distinct ID](doc:umami/setup/consent#distinct-ids) ties sessions to your own user ID.

## Cloud or self-hosted

| | Umami Cloud | Self-hosted |
|---|---|---|
| Price | Free tier, then by events | Free; you run the server |
| Features | Same analytics features; teams, API, links and MCP from Pro, replays and heatmaps from Business | All included |
| Data kept | By plan: 6 months, 2 years, 5 years or custom | Until you delete it |
| Email reports | Yes | Cloud only |

Plans are on [Plans and pricing](doc:umami/admin/plans).

## Who it suits

- Developers who want analytics they can run in a container next to their app, with a full API.
- Products that want funnels and retention without cookies or a banner for analytics.
- Small sites, through Cloud's free tier.

## When to use something else

- **You need numbers no one has to maintain** and do not want Cloud: self-hosting means updates, PostgreSQL backups and scaling are yours.
- **You need a single visitor across domains or long periods.** Sessions are per website and per salt period.
- **Your legal review rules out any hashed identifier kept for a month.** Choose daily rotation, or a tool built around it.
- **You need ad-platform audiences or conversion exports.**

Start with [installing the tracker](doc:umami/setup/install).
