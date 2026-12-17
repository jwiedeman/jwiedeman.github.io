---
title: Plans
summary: Woopra has two plans; Pro starts at $999 a month for 5 million events with 24 months of data and 50 seats, and Enterprise is quoted and adds SSO, warehouse sync and longer retention.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.woopra.com/pricing
  - https://docs.woopra.com/docs/estimating-total-event-count
  - https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
order: 1
---

| | Pro | Enterprise |
|---|---|---|
| Price | From [[fact:woopra#pro_price]] | Quoted |
| Events a month | From [[fact:woopra#pro_events]] | Custom |
| Data retention | [[fact:woopra#pro_retention]] | Custom, 50+ months on the comparison table |
| Seats | [[fact:woopra#pro_seats]] | Custom |
| Support | Online | Dedicated, with onboarding |
| Main additions | All reports, triggers, scheduled batches, data loader, AI copilot | Data warehouse sync, data stores, company (B2B) tracking, single sign-on, data governance, AI predictions and summaries, custom identifiers |

A new project starts on Pro with a 30-day free trial; billing begins in the second month and recurs every 30 days. There is no permanent free plan. Several projects for one company can share one subscription, so a test project does not need its own plan.

Enterprise is sold under Appier's AIRIS name on parts of the pricing page.

## Estimating your volume

An event is every tracked action and also every change to a user property or segment membership. Woopra's own estimate is 20 to 50 events per monthly visitor for software products and 10 to 20 for online stores. At that rate the entry tier covers roughly 100,000 to 250,000 monthly visitors for a software product. Integrations that write events, and triggers that update properties, add to the count without any visitor doing anything.

Over the quota, collection continues and you pay overage. Woopra's pricing page does not publish the overage rate.
