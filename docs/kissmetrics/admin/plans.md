---
title: Plans
summary: Kissmetrics charges by events a month; Free covers 100,000 events and 3 seats, Growth starts at $99 for 500,000, and the price per event falls at 2 million and 5 million.
status: proven
checked: 2026-12-22
sources:
  - url: https://kissmetrics.io/pricing
    quotes:
      - "A visitor who views five pages and signs up is six events."
      - "100k events a month, 3 seats, no card"
      - "20% off when billed annually"
      - "Unlimited seats and integrations"
      - "Metrics, API access and up to 3 active integrations come with it."
      - "Tracking, the Funnels and Activity reports, the chat, dashboards and live view, with 100k events a month"
      - "Every report in the app"
      - "Performance: campaign, signup and revenue on the same person"
      - "Populations: groups of people you can reuse as filters"
      - "Export any report and its data"
      - "$198 / month"
      - "$297 / month"
      - "$299 / month"
      - "$449 / month"
      - "$499 / month"
      - "You never pay more than the next threshold."
      - "Above 5M events a month, we price to your volume."
      - "Cancel from your account settings and pick the date. Growth stays on until then, and you keep the Free plan after."
  - url: https://kissmetrics.io/product/workflows/data-export
    quotes:
      - "Free includes 2 scheduled reports"
  - url: https://support.kissmetrics.io/docs/deleting-data-from-your-site
    quotes:
      - "hidden events continue counting toward total event count"
  - url: https://support.kissmetrics.io/docs/your-kissmetrics-accounts-billing
    quotes:
      - "you can update your billing information in Settings > Manage Billing and access your payment/invoice records here"
  - url: https://kissmetrics.io/terms
    quotes:
      - "Plans renew automatically unless you email billing@kissmetrics.io at least 30 days before expiration with cancellation notice."
      - "No refunds for partial or unused months"
      - "Overages either charge separately or trigger automatic upgrades to the less expensive option"
      - "Effective Date: December 28, 2023"
order: 1
---

An event is any tracked action: a page view, a signup, a click. A visitor who views five pages and signs up is six events.[^1]

The pricing page describes two plans:[^1]

| | Free | Growth |
|---|---|---|
| Events a month | 100,000 | From 500,000 |
| Price | $0, no card | From $99 a month; 20% less billed yearly |
| Seats | [[fact:kissmetrics#free_seats]] | Unlimited |
| Integrations active at once | 3 | Unlimited |
| Reports | Funnels and Activity, plus Live, dashboards, metrics and chat | Every report, including Performance (campaign to revenue), Revenue, Path, Cohorts and People search |
| Populations, export of reports | No | Yes |
| API access | Yes | Yes |

Revenue by campaign is on Growth only.[^1] Free also includes two scheduled reports.[^2]

## Growth prices by volume

The published table in December 2026:[^1]

| Events a month | Per month | Per 1,000 events |
|---|---|---|
| 500,000 | $99 | $0.20 |
| 1 million | $198 | $0.20 |
| 1.5 million | $297 | $0.20 |
| 2 million | $299 | $0.15 |
| 3 million | $449 | $0.15 |
| 5 million | $499 | $0.10 |
| More than 5 million | Quoted | Lower |

You never pay more than the next threshold,[^1] so just under 2 million events should cost no more than the $299 for 2 million.

## What drives the count

A page view is a billed event like any other,[^1] and the automatic **Page View** is the one that adds up. [It may already be on](doc:kissmetrics/reference/events#page-view-may-be-on). Hiding an event in the app does not help, because hidden events still count.[^3] Turn off the ones you do not report on in the [JavaScript settings](doc:kissmetrics/reference/events#settings-you-can-change).

## Billing and canceling

The account owner updates the card and finds invoices under **Settings → Manage Billing**.[^4]

Kissmetrics' own pages disagree on canceling. The pricing page says you cancel in account settings, pick a date, and keep Free afterwards.[^1] The terms of use, dated December 2023, say plans renew unless you email billing@kissmetrics.io at least 30 days before they expire, with no refund for unused months.[^5] Do both, a month ahead.

The same terms say going over your allowance is either billed separately or triggers an upgrade, whichever is cheaper.[^5]
