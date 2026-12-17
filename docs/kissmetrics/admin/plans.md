---
title: Plans
summary: Kissmetrics charges by events a month; Free covers 100,000 events and 3 seats, Growth starts at $99 for 500,000, and the price per event falls at 2 million and 5 million.
status: reviewed
checked: 2026-12-16
sources:
  - https://kissmetrics.io/pricing
  - https://support.kissmetrics.io/docs/your-kissmetrics-accounts-billing
  - https://support.kissmetrics.io/docs/removing-a-site-or-product-from-your-account
order: 1
---

An event is any action recorded: a page view, a signup, a click. A visitor who views five pages and signs up is six events if page views are on.

| | Free | Growth |
|---|---|---|
| Events a month | 100,000 | From 500,000 |
| Price | $0, no card | From $99 a month; 20% less billed yearly |
| Seats | [[fact:kissmetrics#free_seats]] | Unlimited |
| Integrations active at once | 3 | Unlimited |
| Reports | Funnels, Activity, Live, dashboards, metrics | All, including Revenue, Path, Cohorts, People search, A/B tests and Performance (campaign to revenue) |
| Populations, export of report data | No | Yes |
| API access | Yes | Yes |

## Growth prices by volume

Kissmetrics' published table, December 2026:

| Events a month | Per month | Per 1,000 events |
|---|---|---|
| 500,000 | $99 | $0.20 |
| 1 million | $198 | $0.20 |
| 1.5 million | $297 | $0.20 |
| 2 million | $299 | $0.15 |
| 3 million | $449 | $0.15 |
| 5 million | $499 | $0.10 |
| More than 5 million | Quoted | Lower |

The page says you never pay more than the next threshold, which is why 2 million costs about the same as 1.5 million. Kissmetrics also sells a managed "CRO Program" separately.

## What drives the count

The automatic `Visited Site` event, campaign and search events, and any **Page View** tracking you turn on all count. A content-heavy site with page views on can use its allowance quickly. Turn off automatic events you do not report on, under the [JavaScript settings](doc:kissmetrics/reference/events#settings-you-can-change).

## Billing and cancelling

The account owner updates the card under **Settings → Manage Billing**, where invoices are also listed. Pricing says Growth can be cancelled from account settings, staying active to the chosen date and dropping to Free afterwards; the older help article instead says to email billing@kissmetrics.io to close an account. Billing questions go to the same address.
