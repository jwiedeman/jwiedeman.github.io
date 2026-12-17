---
title: Roles
summary: Amazon Ads has three standard roles, Viewer, Editor and Admin, plus custom per-area permissions; only an Admin can add users or change payment settings.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/permissions
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/manager-accounts
  - https://advertising.amazon.com/resources/whats-new/custom-access-controls
  - https://advertising.amazon.com/library/guides/advertiser-account
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
order: 2
---

| Role | Can do | Give it to |
|---|---|---|
| **Viewer** | See campaigns, content and reports | Analysts, finance, clients watching an agency |
| **Editor** | Also create and change campaigns, ads and portfolios | People who run campaigns |
| **Admin** | Also change payment settings and add or remove users | Two or three owners |

The person who creates an account is its Admin. Roles apply across sponsored ads and display, video and audio in the same account.

## Custom permissions

Instead of a role, an Admin can set View or View and Edit for each area separately. The areas include campaign manager, advertising reports, Stores builder and billing. Typical uses are billing only for a finance team and Stores builder only for a creative agency. Events Manager has its own permission: anyone sending Events API data needs **View and Edit** on it.

Seller accounts set these permissions in Seller Central after the user is invited.

## Manager account access

A manager account linked to an advertiser gets Editor or Viewer, chosen by the advertiser. Its users inherit that level. A Viewer manager account can read data and run reports; edits through the API are refused.

## The API follows the role

An API app acts with the permissions of the user who authorized it. If that user is a Viewer, write calls return `401 Unauthorized`. Payment and user-management permissions do not affect the API.
