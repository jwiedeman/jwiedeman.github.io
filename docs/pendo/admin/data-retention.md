---
title: Data retention and deletion
summary: Pendo keeps raw event data for 7 years by default (shorter on request) and replays for 30 or 90 days; delete visitors and accounts through the bulk deletion API or support, and use Do Not Process to stop collection.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/360051268732-Subscription-data-retention
  - https://support.pendo.io/hc/en-us/articles/13857784403611-Bulk-delete-accounts-and-visitors-through-the-API
  - https://support.pendo.io/hc/en-us/articles/360031869612-General-Data-Protection-Regulation-GDPR
  - https://support.pendo.io/hc/en-us/articles/19310195851931-Opt-out-of-tracking-with-DNP
order: 6
---

## How long data is kept

| Data | Kept |
|---|---|
| Raw events | [[fact:pendo#raw_retention]], rolling daily |
| Free and Starter interface | Only the last 12 months (Free) or 24 months (Starter) are shown; the rest is kept |
| Session replays | 30 days, or 90 with extended retention |
| Tags, guides, segments, settings | Not affected by event retention |

## Shorten retention

Ask Pendo technical support for any period from 1 to 84 months. Pendo reviews the request with your subscription's managers, then queues older data for deletion. A mistake can sometimes be reversed if reported within 28 days. You can also delete one app's old data by moving its **Application Start Date** forward.

## Delete visitors or accounts

| Route | Notes |
|---|---|
| Bulk deletion API | Needs API access and an integration key; up to 500 visitors or accounts per request, at most about one request a second |
| Pendo support | Send the visitor IDs (not necessarily emails) and subscription names |

Requests are batched and take up to 21 days. Data is still collected until the job starts; to stop it at once, set **Do Not Process** first. Deletion is permanent. Afterwards Pendo keeps the IDs on the DNP list so they are not collected again; ask support if those must go too.

Deleting an account also deletes its visitors, unless they belong to another account or have events with no account.

## Stop collecting without deleting

**Do Not Process** stops future events, guides and replays for a visitor or account and keeps the past. See [consent and privacy](doc:pendo/setup/consent#do-not-process-dnp).
