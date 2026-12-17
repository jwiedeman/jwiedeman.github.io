---
title: Plans and pricing
summary: Pendo bills by monthly active users; Free covers up to 500 MAUs and one year of visible history, while Base, Core and Ultimate are quoted.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.pendo.io/pricing/
  - https://www.pendo.io/pendo-free/
  - https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
  - https://support.pendo.io/hc/en-us/articles/6837988357659-Monthly-active-users-MAU
  - https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
order: 1
---

| Plan | MAUs | Price |
|---|---|---|
| **Free** | Up to [[fact:pendo#free_mau]] | $0 |
| **Base** | Custom | Quoted |
| **Core** | Custom | Quoted |
| **Ultimate** | Custom | Quoted |

From Pendo's pricing page in December 2026. Pendo's support articles also mention an older **Starter** plan.

## Monthly active users

An MAU is a unique visitor ID active in the last 30 days. On the current pricing model each application counts MAU separately, so a person who uses your web app and your iOS app counts twice; add the per-app lines rather than trusting a chart's Total. Older contracts count once per subscription. **Settings → Subscription settings → Basic settings** shows which model you are on, marked "(Used for billing)".

What changes the count:

- Anonymous visitors count only if anonymous visitor data is turned on.
- Visitors whose events are all excluded by exclude lists do not count.
- Changing the visitor ID format creates new visitors and raises MAU for a while.

## Free

Free includes analytics with Page, Feature and Track Event tagging, segments, funnels, paths and retention, guides, Pendo-branded NPS, dashboards, roadmaps, agent analytics and unlimited internal users. It excludes most AI features, Product Areas and Data Explorer. You need a business email to sign up. The interface shows 12 months of data (Starter showed 24) though Pendo keeps raw data for [[fact:pendo#raw_retention]], so upgrading reveals older history.

Pendo's free-plan page now steers new users to **Novus**, a separate AI-native product in free beta, and says existing Pendo Free customers can keep their accounts.
