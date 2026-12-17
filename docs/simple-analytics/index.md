---
title: Simple Analytics
summary: A Dutch analytics service that keeps no IP addresses, cookies or visitor hashes at all; it counts a "visitor" whenever a page view arrives from another site, and takes country from the browser's time zone.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simpleanalytics.com/about
  - https://www.simpleanalytics.com/pricing
  - https://docs.simpleanalytics.com/what-we-collect
  - https://docs.simpleanalytics.com/explained/unique-visits
  - https://docs.simpleanalytics.com/compliance
---

Simple Analytics is a hosted web analytics service from Simple Analytics B.V. in Amsterdam, founded in September 2018 by Adriaan van Rossum. A script records page views and events; the dashboard shows pages, referrers, campaigns, countries, devices, goals and events. It goes further than most cookieless tools in what it refuses to collect.

## What it does not collect

- **No cookies** or similar device storage.
- **No IP addresses.** They are dropped from every request and not hashed. Country comes from the browser's time zone instead.
- **No visitor identifier.** There is no daily hash. Nothing links two page views to one person except the referrer.

## How "visitors" are counted

What the dashboard calls a visitor is a **unique page view**: a page view with no referrer, or with a referrer from another hostname. Page views whose referrer is your own site, reloads and back/forward navigation are not unique. Each unique page view starts a "session", and following internal page views belong to it, with no timeout.

This has consequences you should know before comparing numbers:

- Someone who arrives from Google twice in a day counts twice.
- A visit that returns from a payment provider looks like a new visitor unless you list the provider as a non-unique hostname.
- There are no returning-visitor, retention or cross-device figures at all.

## Who it suits

- Organizations whose legal reading allows no personal data and no device storage of any kind, including hashed identifiers.
- Sites that want a dashboard, goals and simple funnels without a consent banner for analytics.
- Hobby sites, through a free plan with a month of history.

## When to use something else

- **You need anything per person**: returning visitors, retention, cohorts, user journeys across sessions.
- **You need accurate unique-person counts.** The referrer method counts entrances, not people.
- **You want to self-host.** Simple Analytics is hosted only.

Prices are on [Plans and pricing](doc:simple-analytics/admin/plans). Start with [installing the script](doc:simple-analytics/setup/install).
