---
title: Consent, cookies and data
summary: LinkedIn has no consent mode, so block the Insight Tag until visitors agree where the law requires it; this page lists the cookies it sets and how long LinkedIn keeps the data.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a489169
  - https://www.linkedin.com/legal/l/cookie-table
  - https://www.linkedin.com/help/lms/answer/a418880
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
order: 4
---

LinkedIn makes the site owner responsible for getting any consent the law requires before data reaches LinkedIn, and gives no legal advice. Unlike some ad pixels, the Insight Tag has no documented hold-and-release consent switch that we could find. The practical choice is to load the tag only after a visitor accepts advertising cookies, through your consent tool or tag manager.

## Cookies

From LinkedIn's cookie table. "Your domain" means a first-party cookie set by the tag on your site.

| Cookie | Domain | Lifetime | Purpose |
|---|---|---|---|
| `li_fat_id` | Your domain | [[fact:linkedin-ads#fat_id_cookie_lifetime]] | Click ID for conversion tracking and retargeting |
| `li_giant` | Your domain | 7 days | Identifier for groups of members, for conversion tracking |
| `li_sugr` | `.linkedin.com` | 90 days | Probabilistic identity match |
| `UserMatchHistory` | `linkedin.com` | 30 days | Last ID sync time |
| `AnalyticsSyncHistory` | `.linkedin.com` | 30 days | Last sync with the analytics cookie |
| `bcookie` | `.linkedin.com` | 1 year | Device ID, abuse detection |
| `lidc` | `.linkedin.com` | 24 hours | Data center routing |

The tag also creates a first-party LinkedIn Ads ID (`li_adsid`), only for traffic outside the EU, EEA, UK and Quebec. It was not in the cookie table when we checked.

## What LinkedIn keeps

LinkedIn says it removes data that directly identifies a member within 7 days and deletes the remaining pseudonymized Insight Tag data within 180 days. Data is stored in the US. With enhanced matching, email addresses are hashed in the browser before they are sent.

The mapping from an `li_fat_id` to a member is kept for 365 days, so a click ID can still match a server conversion after the browser cookie has expired.

## Sensitive pages

Do not put the tag on pages that collect or show sensitive data, such as consumer health or financial account pages. This is a LinkedIn rule, not only good practice.

## Server events

The [Conversions API](doc:linkedin-ads/setup/server-side) has no consent field. Your server decides whether to send a visitor's events.
