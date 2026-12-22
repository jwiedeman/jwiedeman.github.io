---
title: Roles
summary: Amazon Ads has three standard roles, Viewer, Editor and Admin, plus custom permissions per area; only an Admin can add users or change payment settings.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/permissions.md
    quotes:
      - "grants ability to view content and existing campaigns"
      - "grants viewer privileges plus the ability to change content, create new ads, create portfolios, and manage existing campaigns"
      - "grants editor privileges plus the ability to change payment settings and add or remove users"
      - "By default, the creator of a sponsored ads account has Admin permissions."
      - "For seller accounts, admin users can manage granular permissions in Seller Central after inviting another user."
      - "Requests will receive a 401 Unauthorized response if the authorizing account does not have the required permissions."
      - "Permissions for payment settings and user management do not affect the behavior of the API."
      - "Alternatively, admin users can choose to grant granular permissions to a given user across six permission fields."
  - url: https://advertising.amazon.com/library/guides/advertiser-account
    quotes:
      - "You can assign standardized roles (admin, editor, viewer) or create custom application-level permissions for specific team members."
      - "permissions across both Amazon DSP and sponsored ads applications"
  - url: https://advertising.amazon.com/resources/whats-new/custom-access-controls
    quotes:
      - "billing access for finance teams, Stores builder access for creative agencies"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/overview.md
    quotes:
      - "Grant it at the advertiser level, not the manager account level."
      - "The API user needs Event Manager = Edit"
      - "The advertiser must accept the Events API terms themselves, in their own Amazon Ads account. It cannot be delegated to a partner."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/authorization/manager-accounts.md
    quotes:
      - "can choose in the console whether to enable Editor or Viewer permissions for the manager account"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/account-linking/overview.md
    quotes:
      - "The advertiser decides whether to approve and chooses the permission to grant."
      - "Global Account with Sponsored Ads only | Yes, except for seller accounts | Yes | Yes | No"
order: 2
---

| Role | Can do[^1] | Give it to |
|---|---|---|
| **Viewer** | See content and campaigns | Analysts, clients watching an agency |
| **Editor** | Also create ads and portfolios, and change campaigns | People who run campaigns |
| **Admin** | Also change payment settings and add or remove users | Two or three owners |

Whoever creates a sponsored ads account is its Admin.[^1] In a merged [advertiser account](doc:amazon-ads/admin/account-structure), the same roles cover sponsored ads and display, video and audio.[^2]

## Custom permissions

An Admin can grant areas one by one instead of a role.[^1] The usual reasons are billing only for a finance team and Stores builder only for a creative agency.[^3]

For seller accounts, you invite the person first and then set the detailed permissions in Seller Central.[^1]

## The permission developers miss

Sending conversions through the [Events API](doc:amazon-ads/setup/server-side) needs **Event Manager** set to **Edit**, granted on the advertiser account and not on the manager account above it.[^4] The advertiser must also accept the Events API terms in person. An agency or data platform cannot do it for them.[^4]

## Manager accounts and the API

When a manager account is linked to someone else's sponsored ads account, the owner of that account decides whether it gets Editor or Viewer.[^5] Admin is possible too, except on seller accounts.[^6]

An API app can do what the person who authorized it can do. If that person lacks the permission, the call returns `401 Unauthorized`. Payment and user-management permissions make no difference in the API.[^1]
