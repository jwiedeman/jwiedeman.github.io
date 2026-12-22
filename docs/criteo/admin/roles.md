---
title: Roles
summary: Commerce Growth has five advertiser roles (Administrator, Business, Technical, Billing, Read-only) and separate agency roles; only Administrators manage users, and every account needs at least one.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/managing-user-roles-KBEB6VmZp2.md
    quotes:
      - "There are five user roles in Commerce Growth."
      - "The administrator has full control over the account."
      - "This includes budgets, analytics, creatives, audiences, catalogs, and events."
      - "This role cannot manage other user roles."
      - "This role does not have access to campaign management activities like budgets, analytics, or creatives."
      - "The billing role has complete access to billing and payments only."
      - "This includes extracting reports and analyzing campaign performance."
      - "An account should always have one administrator assigned."
      - "There can be multiple administrators assigned to an account."
  - url: https://help.criteo.com/kb/guide/en/agency-users-and-permissions-RCeOXZ36QK.md
    quotes:
      - "These roles can only be assigned via the Agency Team view and not in the Team view for an individual advertiser."
      - "An agency must have at least one Agency Administrator."
      - "Define an advertiser-level role to agency users for each advertiser account."
      - "View agency administrators list within the agency."
      - "The Agency Business role cannot manage other user roles within the agency workspace or within the advertiser workspace."
      - "The Agency Read-Only role can view everything except for billing and payments."
      - "The agency workspace doesn't include a Billing and Payments section."
  - url: https://help.criteo.com/kb/guide/en/managing-agency-user-accounts-JusXuHCeoz.md
    quotes:
      - "full operational control of advertiser accounts (except User management and Billing and Payment)."
order: 2
---

## Advertiser roles

Commerce Growth has five roles.[^1]

| Role | Can do | Give it to |
|---|---|---|
| **Administrator** | Everything: campaigns, budgets, bidding, catalog, tags, invoices and payment, users | Two owners |
| **Business** | Campaigns and assets: budgets, analytics, creatives, audiences, catalogs, events. Not users | Campaign managers |
| **Technical** | Catalogs, tags and event fixes. No budgets, analytics or creatives | Developers |
| **Billing** | Billing and payments only | Finance |
| **Read-only** | View the account and export reports | Everyone else |

An account can have several Administrators and must always keep at least one.[^1] Two is safer: if the only one leaves the company, nobody else can add users.

The Technical role cannot open analytics, so a developer who has to compare Criteo's sales with yours needs Business, or someone to export the report.

## Agency roles

Agencies have their own workspace with two layers of roles.[^2]

| Layer | Role | Can do |
|---|---|---|
| Agency | **Agency Administrator** | Manage the agency team, see all linked advertisers, assign advertisers and set each person's advertiser role. At least one is required |
| Agency | **Agency Employee** | See their own status, the list of administrators and the advertisers assigned to them |
| Advertiser | **Agency Business** | Create and edit campaigns and assets for assigned advertisers. Not users or billing[^3] |
| Advertiser | **Agency Read-Only** | View everything except billing and payments |

The two agency-level roles are set in the Agency Team view, not on an advertiser's Team page. The agency workspace has no billing section, so changing an agency's billing details means contacting Criteo.[^2]

To give someone a role, see [add, change and remove users](doc:criteo/admin/add-users).
