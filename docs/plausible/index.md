---
title: Plausible Analytics
summary: A paid, cookieless web analytics service from Estonia with a single-page dashboard; it counts visitors with a daily-rotating hash instead of an ID, and its code is open source for self-hosting.
status: reviewed
checked: 2026-12-16
sources:
  - https://plausible.io/docs
  - https://plausible.io/data-policy
  - https://plausible.io/about
  - https://plausible.io/self-hosted-web-analytics
  - https://plausible.io/docs/metrics-definitions
  - https://plausible.io/docs/subscription-plans
  - https://plausible.io/dpa
---

Plausible is a small, deliberately limited alternative to Google Analytics. A script on your pages sends page views and events to Plausible's servers in the EU, and one dashboard shows visitors, sources, pages, locations, devices and goals. There are no cookies and no stored IP addresses. It is run by Plausible Insights OÜ, an Estonian company that is self-funded, and costs from [[fact:plausible#plans_from]].

## How it counts people

Each request carries the visitor's IP address and user agent. Plausible combines them with your site's domain and a random salt, hashes the result, and keeps only the hash. The salt is replaced every 24 hours, so the same person gets a new hash the next day.

The consequences are the whole trade-off of the product:

- **No banner needed for Plausible itself**, by Plausible's own account, because nothing is stored on the device and no personal data is kept. Check that against your own legal advice.
- **"Unique visitors" are unique per day.** Someone who visits on Monday and Tuesday counts twice in a two-day range. Weekly and monthly visitor totals are higher than a cookie-based tool would show.
- **No returning-visitor, cohort or cross-device reports.** There is nothing to link visits over days.
- **Visits** end after [[fact:plausible#session_timeout]] without activity.

## Who it suits

- Sites that want traffic and conversion numbers without a cookie banner for analytics.
- Small teams and agencies who want a dashboard a client can read without training.
- Organizations that want EU hosting with an EU company, or the option to self-host the same code.

## When to use something else

- **You need user-level analysis**: retention, lifetime value, logged-in journeys over weeks. Plausible has no user ID.
- **You need to feed ad platforms.** There are no audiences or conversion exports to ad networks.
- **You need custom reports or raw data on a small plan.** Custom properties, funnels, revenue and the Stats API start on Business; scheduled raw exports are Enterprise only.
- **You want every premium feature for free by self-hosting.** Community Edition leaves out funnels, user journeys, revenue goals and SSO, and is released twice a year.

## Cloud or Community Edition

| | Plausible Cloud | Community Edition |
|---|---|---|
| Price | Subscription by monthly pageviews and events | Free (AGPL v3); you pay for the server |
| Updates | Continuous | Long-term release twice a year |
| Funnels, journeys, revenue, SSO, Sites API | By plan | Not included |
| Support | From the team | Community forum only |

See [plans](doc:plausible/admin/plans) and [self-hosting](doc:plausible/setup/self-host). Start with [installing the script](doc:plausible/setup/install).
