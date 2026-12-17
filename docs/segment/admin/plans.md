---
title: Plans and billing
summary: Segment bills by monthly tracked users; Free covers 1,000, Team starts at $120 a month for 10,000, and Business is quoted, with most governance features on Business only.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/en-us/products/connections/pricing
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
  - https://www.twilio.com/docs/segment/guides/what-is-replay
  - https://www.twilio.com/docs/segment/segment-app/iam/membership
order: 1
---

You pay for people, not events. Segment counts each distinct user ID in the month, then adds each anonymous ID that was never tied to a user ID. Events per person are mostly free, up to a throughput allowance few customers reach.

## The three plans

Prices are Twilio's published list prices as of December 2026.

| | Free | Team | Business |
|---|---|---|---|
| Monthly tracked users | [[fact:segment#free_mtus]] | [[fact:segment#team_mtus]] included | Quoted |
| Price | $0 | From [[fact:segment#team_price]] | Quoted |
| Extra users, per 1,000 | Not sold | $12 up to 25,000; $11 to 100,000; $10 above | Quoted |
| Sources | [[fact:segment#free_sources]] | Unlimited | Unlimited |
| Warehouses and loads | 1, daily | 1, twice daily | Unlimited, custom schedule |
| Seats | 10 | 10 | Unlimited |
| Roles | Owner and Source Admin only | Owner and Source Admin only | All [roles](doc:segment/admin/roles), single sign-on |
| Destination filters, schema filters | No | No | Yes |
| Protocols | No | No | Paid add-on |
| Replays, EU data storage, HIPAA | No | No | Yes (HIPAA needs a BAA) |

Team has a 14-day trial, is paid by card, and can be monthly or annual; Twilio says annual saves up to 20%. Business is invoiced on a contract.

The pricing page is not fully consistent. Its FAQ gives $10 for every extra 1,000 users on Team, while its comparison table gives the tiered $12, $11 and $10 above. The table lists the public API on all three plans, while the FAQ names it as a reason to move to Team. Confirm both with Twilio before you budget.

## What raises the count

- **Anonymous traffic.** Every visitor who never logs in is a tracked user. A content site with a million visitors needs a million-user plan, even if only 2% sign up.
- **New anonymous IDs for the same person.** Private windows, cleared cookies, a second domain, or calling `reset()` too often each make a new one. See [Identify users](doc:segment/setup/identify-users#when-one-person-becomes-two).
- **Bots.** Segment has no bot filter, so crawlers that run JavaScript are billed. Drop them in your code (see [Filter data](doc:segment/use/filter-data)).
- **Event cloud sources.** Email and support tools that send events with their own IDs add people you may not otherwise track.

Batching, Protocols-blocked events and Reverse ETL extraction do not add to the count. Forwarding blocked events to a separate source adds one user in total.

## See your usage

Open [[fact:segment#usage_path]]. It shows the plan, what is included, what you have used this billing period, any overage, a daily breakdown by source, and the last twelve months. Check it a week after any tracking change: a jump there is usually an identity bug, not growth.

## Throughput

Some plans cap API calls plus objects per tracked user per month. Twilio's example is a limit of 250 on a 10,000-user plan, which allows 2.5 million calls a month. The published table calls Free and Team "Standard" without giving the number.
