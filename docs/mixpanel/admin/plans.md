---
title: Plans and pricing
summary: Free covers 1 million events a month; Growth adds pay-as-you-go events above an included allowance; Enterprise is quoted. Bills count events across every project in the organization.
status: reviewed
checked: 2026-12-16
sources:
  - https://mixpanel.com/pricing/
  - https://docs.mixpanel.com/docs/pricing
  - https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
  - https://docs.mixpanel.com/changelogs
order: 1
---

Mixpanel charges by events per month, summed across all projects in the organization. Seats and saved reports are unlimited on every plan.

| Plan | Price | Events |
|---|---|---|
| **Free** | $0 | [[fact:mixpanel#free_events]] |
| **Growth** | $0 up to the included events, then by volume | [[fact:mixpanel#growth_included_events]] included; paid tiers above |
| **Enterprise** | Quoted | Agreed in the contract |

On Mixpanel's pricing page in December 2026, Growth on annual billing was $75 a month for 3 million events and $576 a month for 10 million, with higher prices on monthly billing and custom pricing above 70 million. Prices change; check [mixpanel.com/pricing](https://mixpanel.com/pricing/).

Group Analytics, Data Pipelines (export to a warehouse) and extra Session Replay volume are paid add-ons for Growth and Enterprise. Mixpanel does not publish their prices. Some customers are still on older plans billed by monthly tracked users.

## What is not billed

`$identify`, `$create_alias`, `$merge`, `$opt_in`, the Session Replay checkpoint event `$mp_session_record`, and user profile updates do not count. From December 2026, feature-flag exposure events outside an experiment do not count either.

## When you go over

- **Free:** collection continues, but queries are paused until you upgrade.
- **Growth:** collection continues and the extra events are billed next month at your plan's rate.

There is no spending cap. Owners and Billing Admins get emails at 85%, 100%, 110%, 120%, 200%, 300% and 400% of the plan.

## Imported history is billed when it arrives

Since September 1, 2025, events are counted by the month Mixpanel receives them, not the month they happened. A backfill of last year's events lands on this month's bill. Some older accounts still count by event time; Organization Settings → Plan Details & Billing → Data Usage shows which.

## Cut the bill

1. Break down "All Events" by event name for a month and find what is large and unused. Lexicon also shows how often each event is queried.
2. Drop unwanted events in Lexicon (this stops future ingestion; hiding does not), or stop sending them.
3. Check Autocapture and development projects, which count like anything else.

Only the Owner and Billing Admin [roles](doc:mixpanel/admin/roles) can change plans. Downgrades take effect at the next billing date.
