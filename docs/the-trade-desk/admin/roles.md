---
title: Roles
summary: The Trade Desk's User Management Platform has view-only and view-and-edit roles for campaigns, reports, private deals and users, plus a DMP role; access is scoped by access groups of partners and advertisers.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
order: 2
---

Roles say what a person can do. Access groups say where: which partners and advertisers. A user can hold several roles at once.

| Role | Can do |
|---|---|
| Campaign Manager (View-Only) | See partner, advertiser and campaign details |
| Campaign Manager (View/Edit) | Also change them |
| Reporting Manager (View-Only) | See and download user-defined reports (My Reports) |
| Reporting Manager (View/Edit) | Also create them |
| PMP Manager (View-Only) | See first-party deals and commitments |
| PMP Manager (View/Edit) | Also create and manage them |
| DMP Manager | Create and manage audiences in the Data Marketplace |
| User Manager (View-Only) | See users, roles and access groups |
| User Manager (View/Edit) | Add and change users, roles and access groups, including bulk edits |

## Access groups

Each organization has one root access group holding all its partners. Admins create access groups under it, which can be nested so that a child inherits its parent's settings. Assigning people to groups rather than to single advertisers keeps permissions manageable as accounts grow. Sub-admins must belong to exactly one access group.

## Brands and agencies

When an agency runs a brand's seat, each has its own organization. The brand's user managers see the agency's invited users but cannot edit them; the agency manages its own staff within what the brand allows.

## What the User Management Platform does not show

API accounts, partner seats owned by a brand but operated by an agency, and The Trade Desk's own staff do not appear in it. Legacy and non-standard roles are not shown either. Ask your account manager to audit those.
