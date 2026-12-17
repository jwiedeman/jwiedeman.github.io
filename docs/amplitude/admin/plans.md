---
title: Plans and pricing
summary: Free includes 2 million events a month and one year of data; Plus is self-serve pay-as-you-go; Growth and Enterprise are quoted. Seats are unlimited on every plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/pricing
  - https://amplitude.com/docs/admin/billing-use/plans-and-billing
  - https://amplitude.com/docs/admin/billing-use/mtu-guide
  - https://amplitude.com/docs/data/limits-and-quotas
order: 1
---

| Plan | Price | Volume | Data kept |
|---|---|---|---|
| **Free** | $0 | [[fact:amplitude#free_events]] | 1 year |
| **Plus** | Self-serve; first 2 million events a month free, then pay as you go | Up to 700,000 MTUs or 70 million events | 2 years |
| **Growth** | Quoted, by events | Agreed | 7 years |
| **Enterprise** | Quoted, by events | Agreed | 7 years |

Figures are from Amplitude's pricing page in December 2026; check [amplitude.com/pricing](https://amplitude.com/pricing) before buying. Every plan has unlimited seats. Growth adds unlimited custom cohorts (Plus has 20), SSO, forecasting and cross-project Portfolio views; Enterprise adds SCIM, finer permissions and unlimited Portfolio projects. Session Replay, Experiment, Guides and Surveys, and the Accounts (group) add-on are sold separately or in limited amounts per plan.

## Events or MTUs

Some plans bill by events per month, others by **monthly tracked users** (MTUs): distinct people who sent at least one event in the calendar month, counted once across projects. MTU plans also carry an events-per-MTU allowance; going over it converts extra events into billable MTUs. Customers who use sampling cannot be on MTU pricing.

Not billed: identify and group identify calls, events you block or delete before ingestion, and experiment exposure and assignment events on MTU plans. Billed: hidden events, backfilled events, and events beyond the 2,000 event-type limit, even though you cannot query them.

## When you go over

Amplitude emails admins at 80%, 90%, 100% and 110% of a paid limit (the first three on Free). Paid plans pay overage at the plan's unit rate. A Free organization that goes over three times is blocked from charts and dashboards; if it keeps going over, Amplitude deletes the account six months after the first block.

## Cut volume

1. In Amplitude Data, **block** events or properties you do not need. Blocked data is never ingested and is not billed, but data sent while blocked cannot be recovered.
2. Turn off Autocapture features you do not use, especially element interactions and network tracking.
3. Remove the code that sends them.

Very large customers can buy **Scale**, which samples by user and scales charts back up. Amplitude does not sample otherwise.

Only an Admin can buy or change a plan, at [[fact:amplitude#billing_path]]. Managers can view the page.
