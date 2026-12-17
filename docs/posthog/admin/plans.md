---
title: Plans and pricing
summary: Each product has a free monthly allowance (1 million analytics events) and then per-unit prices that fall with volume; identified events cost extra, and Boost, Scale and Enterprise packages add security and longer retention.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/pricing
  - https://posthog.com/docs/billing/limits-alerts
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/data/events-retention
  - https://posthog.com/handbook/story
order: 1
---

PostHog bills each product separately by usage. Every product has a free allowance that resets monthly and is shared across all projects in the organization. Seats are unlimited on every plan.

| Product | Free each month |
|---|---|
| Product analytics | [[fact:posthog#free_events]] |
| Session replay | 5,000 recordings |
| Feature flags and experiments | 1 million requests |
| Surveys | 1,500 responses |

## What analytics events cost

Prices on PostHog's pricing page in December 2026, per event, by monthly volume:

| Events a month | Anonymous event | Identified events add |
|---|---|---|
| First 1 million | Free | Free |
| 1 to 2 million | $0.00005 | $0.000198 |
| 2 to 15 million | $0.0000343 | $0.0000697 |
| 15 to 50 million | $0.0000295 | $0.000036 |
| 50 to 100 million | $0.0000218 | $0.0000146 |
| 100 to 250 million | $0.000015 | $0.0000037 |
| Over 250 million | $0.000009 | $0.000001 |

An identified event pays both columns. That is why the [identify settings](doc:posthog/setup/user-id#anonymous-and-identified-events) matter for cost.

## Free and paid

| | Free | Pay-as-you-go |
|---|---|---|
| Card needed | No | Yes |
| Projects | 1 | More than one |
| Event history | [[fact:posthog#retention_free]] | [[fact:posthog#retention_paid]] |

Optional platform packages sit on top of pay-as-you-go: **Boost** ($250 a month), **Scale** ($750) and **Enterprise** (quoted). They add organization security features, longer retention (3, 5 and 7 years) and services such as moving data between regions. Group analytics and identified events are separate paid add-ons.

## Spending caps

In organization billing settings you can set a dollar **billing limit** per product. When it is reached, PostHog stops ingesting that product's data after a short grace period. Owners get emails at 80% and 100% of each limit and of the free allowance. Events dropped by a limit are lost.

PostHog cut analytics and replay prices by up to 80% in July 2024; older guides quote higher numbers.
