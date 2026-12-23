---
title: Roles
summary: DV360 roles come in five families and are given per partner or advertiser. Admin exists only at partner level and is the only role with full control of users and billing.
status: reviewed
checked: 2026-12-23
sources:
  - url: https://developers.google.com/display-video/api/reference/rest/v5/users
    quotes:
      - "They can view and edit billing information, create or modify users, and enable or disable exchanges. This role can only be assigned for a partner entity"
      - "They cannot create and modify users or view billing information"
      - "The user can only build reports and view data for the entity"
      - "The user can only create and manage reports"
      - "including all cost data. They can create and modify planning-related features, including plans and inventory"
      - "They have no access to cost data and cannot start, accept, or negotiate deals"
      - "The user can only create and manage the following client-safe reports: General, Audience Performance, Cross-Partner, Keyword, Order ID, Category, and Third-Party Data Provider"
      - "can't view cost-related data or Marketplace"
      - "they can add other creative admins or creative users to the entity"
      - "They cannot create or modify other users or view billing information. They cannot view revenue models, markups, or any other reseller-sensitive fields. This role can only be assigned for an advertiser entity"
      - "They can create and modify other ADMIN_PARTNER_CLIENT users and view billing information"
  - url: https://developers.google.com/display-video/api/guides/getting-started/overview
    quotes:
      - "These user profiles need Admin, Standard, or Read only permissions for the necessary partners or advertisers"
  - url: https://developers.google.com/display-video/api/guides/tasks/grant-user-access/update-access
    quotes:
      - "To update a user's role for a resource, the request must also remove the user's existing role"
  - https://support.google.com/displayvideo/answer/2723011
order: 2
---

The table follows the role descriptions in Google's API reference.[^1] What it adds from Google's help page is marked.[^4]

| Role | Name in the API | Can do |
|---|---|---|
| **Admin** | `ADMIN` | Everything: campaigns, creatives, reports, users, billing, turning exchanges on and off. Partner level only |
| **Standard** | `STANDARD` | The same campaign, creative and report work. Cannot change users or see billing |
| **Read only** | `READ_ONLY` | View data and build reports |
| **Reporting only** | `REPORTING_ONLY` | Create and manage reports, nothing else |
| **Planner** | `STANDARD_PLANNER` | View campaigns and reports with costs; change plans and inventory |
| **Planner – limited** | `STANDARD_PLANNER_LIMITED` | Planner without cost data; cannot start, accept or negotiate deals |
| **Reporting only – limited** | `LIMITED_REPORTING_ONLY` | Seven client-safe report types only: General, Audience Performance, Cross-Partner, Keyword, Order ID, Category and Third-Party Data Provider. Shows client cost metrics[^4] |
| **Creative** | `CREATIVE` | Manage creatives;[^4] see media plans without costs or Marketplace |
| **Creative admin** | `CREATIVE_ADMIN` | Creative, plus adding other creative admins and creative users |
| **Partner client** | `STANDARD_PARTNER_CLIENT` | Campaign, creative and report work, without seeing revenue models or markups. Cannot change users or see billing. Advertiser level only. Also hides linked accounts, billable cost and platform fees[^4] |
| Partner client, admin version | `ADMIN_PARTNER_CLIENT` | The same work, also without revenue models or markups, plus viewing billing and managing other users of this role. Partner level only |

## Rules

- A person has one role per partner or advertiser. To change it through the API, remove the old role in the same request.[^3]
- All of a person's roles must come from the same family: standard, client-safe, creative, planning-limited or partner client. You cannot make someone Standard on one advertiser and Creative on another.[^4]
- Only Admin, Standard and Read only can use the [API](doc:display-video-360/reference/apis).[^2]

## What to give

Standard at advertiser level for traders, Read only or Reporting only for analysts, and Admin for two or three people at the partner. For clients who should not see your fees, use Partner client if they work in the account and Reporting only – limited if they only read results.
