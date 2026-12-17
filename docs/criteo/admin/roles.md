---
title: Roles
summary: Commerce Growth has five advertiser roles (Administrator, Business, Technical, Billing, Read-only) and separate agency roles; only Administrators manage users, and every account needs at least one.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/managing-user-roles-KBEB6VmZp2.md
  - https://help.criteo.com/kb/guide/en/agency-users-and-permissions-RCeOXZ36QK.md
  - https://help.criteo.com/kb/guide/en/managing-agency-user-accounts-JusXuHCeoz.md
order: 2
---

## Advertiser roles

| Role | Can do | Give it to |
|---|---|---|
| **Administrator** | Everything: campaigns, budgets, bidding, catalog, tags, invoices and payment, users | Two owners |
| **Business** | Campaigns and assets: budgets, analytics, creatives, audiences, catalogs, events. Not users | Campaign managers |
| **Technical** | Integration only: catalogs, tags and event fixes. No budgets, analytics or creatives | Developers |
| **Billing** | Billing and payments only | Finance |
| **Read-only** | View and export reports | Everyone else |

An account can have several Administrators and must always keep at least one. You cannot remove yourself as Administrator unless another exists.

## Agency roles

Agencies get their own workspace with two layers of roles.

| Layer | Role | Can do |
|---|---|---|
| Agency | **Agency Administrator** | Manage the agency team, see all linked advertisers, assign advertisers and set each person's advertiser role. At least one is required |
| Agency | **Agency Employee** | See their own status, the administrators and the advertisers assigned to them |
| Advertiser | **Agency Business** | Same as Business, for assigned advertisers |
| Advertiser | **Agency Read-Only** | View everything except billing |

Agency roles are set on the agency team page, not on a single advertiser's team page. The agency workspace has no billing section; agencies change billing through Criteo support.
