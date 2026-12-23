---
title: Umami
summary: MIT-licensed, cookieless web analytics with product features (funnels, retention, revenue, replays) that you self-host free on PostgreSQL or use as Umami Cloud, which has a free tier.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/cloud
    quotes:
      - "The open-source platform and Umami Cloud share the same analytics features. They differ in who runs the infrastructure, and some Cloud features depend on your plan."
      - "Funnels, goals, journeys, retention, UTM, revenue, and attribution All plans Included"
      - "Teams Pro, Business, and Enterprise Included"
      - "API access Pro, Business, and Enterprise Included"
      - "Session replays Business and Enterprise Included (v3.1 or later)"
      - "Heatmaps Business and Enterprise Included (v3.2 or later)"
      - "Email reports Pro, Business, and Enterprise Cloud only"
      - "Hosting, updates, backups, and scaling Managed by Umami Managed by you"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/LICENSE
    quotes:
      - "Permission is hereby granted, free of charge, to any person obtaining a copy"
      - "Copyright (c) 2022 Umami Software, Inc."
  - url: https://umami.is/docs/metric-definitions
    quotes:
      - "By default, Umami generates an anonymous session identifier by hashing the website ID, visitor IP address, browser User-Agent, and a rotating salt."
      - "The salt rotates monthly by default."
      - "Visitors Unique number of sessions."
      - "visitors with the same effective IP and User-Agent may be grouped together, and changes to those inputs may split one visitor's activity"
      - "A visit is calculated using a hash of the session ID and a rotating salt that changes at the start of every hour."
      - "Self-hosted installations can change the rotation period with SALT_ROTATION."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/tracker/index.ts
    quotes:
      - "let cache: string | undefined;"
      - "...(typeof cache !== 'undefined' && { 'x-umami-cache': cache }),"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/collection-session.ts
    quotes:
      - "let visitId = cache?.visitId || uuid(sessionId, visitSalt);"
      - "const visitSalt = hash(startOfHour(createdAt).toUTCString());"
      - "let iat = cache?.iat || now;"
      - "if (sessionDrift || (!historical && now - iat > 1800)) {"
  - url: https://plausible.io/data-policy
    quotes:
      - "The salt is rotated and deleted every 24 hours."
  - url: https://umami.is/docs/faq
    quotes:
      - "For self-hosted installations, data is retained indefinitely unless you manually delete it."
      - "Umami's web tracker does not use cookies."
  - url: https://umami.is/pricing
    quotes:
      - "Data retention 6 months 2 years 5 years Custom"
      - "Up to 100K events per month"
---

Umami is an open-source analytics application from Umami Software, Inc., under the MIT license.[^2] A small script records page views and events without cookies.[^7] Beyond the usual traffic reports it has funnels, journeys, retention, revenue, attribution, session replays and heatmaps.[^1] The current release is [[fact:umami#latest_version]].

## How it counts people

"Visitors" in Umami means unique session IDs. A session ID is a hash of the website ID, IP address, user agent and a salt that changes every month by default.[^3] So one browser on one network counts as one visitor for a calendar month, then as a new one. Two people with the same IP address and user agent merge into one visitor, and a phone that moves from Wi-Fi to mobile data can become two.[^3]

A month is a long window for a cookieless tool: Plausible discards its salt every 24 hours.[^6] You get returning visitors and retention within the month, at the price of an identifier that lasts longer. Self-hosters can [shorten the rotation](doc:umami/setup/consent#how-long-one-browser-keeps-the-same-id).[^3]

## How it counts visits

A visit ID is a second hash, made from the session ID and a salt that changes at the start of every clock hour.[^3] The tracker keeps the current visit only in the page's memory,[^4] so it can cross the hour in a single-page app but not over a full page load. On an ordinary multi-page site, someone who opens one page at 10:59 and the next at 11:01 makes two visits.

In a single-page app the server works the ID out again on the first request more than 30 minutes after it last did, whether or not the visitor was active in between. The result is a new visit only if the clock hour has changed.[^5] This comes from reading the v3.5.1 code; we did not test it. Compared with a tool that ends a visit after 30 idle minutes, Umami splits visits that cross the hour and joins separate visits that fall within one.

## Cloud or self-hosted

| | Umami Cloud | Self-hosted |
|---|---|---|
| Funnels, retention, revenue, attribution | All plans[^1] | Included[^1] |
| Teams, API | From Pro[^1] | Included[^1] |
| Replays, heatmaps | From Business[^1] | Included[^1] |
| Email reports | From Pro[^1] | Not available[^1] |
| Updates, backups, scaling | Umami[^1] | You[^1] |
| Data kept | 6 months to 5 years by plan, custom on Enterprise[^8] | Until you delete it[^7] |

Prices are on [Plans and pricing](doc:umami/admin/plans).

## When to use something else

- **You do not want to run a server and need more than the free tier's 100K events a month.**[^8] Then compare Cloud's price with other hosted tools, because "free and open source" no longer decides it.
- **You need one visitor across months or devices without a login.** The hash cannot do that. With a login, [Distinct IDs](doc:umami/setup/consent#distinct-ids) can.
- **Your legal review rules out a hashed identifier that lasts a month.** Choose daily rotation, or a tool built around it.

To start, [install the tracker](doc:umami/setup/install) or [set up your own server](doc:umami/setup/self-host).
