---
title: Roles
summary: DV360 roles come in five families and are given per partner or advertiser. Admin exists only at partner level and is the only role with full control of users and billing.
status: proven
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
  - url: https://support.google.com/displayvideo/answer/2723011
    quotes:
      - "This role only exists at the partner level"
      - "They can see other users but can't create or edit users. They cannot access billing features"
      - "These users have access to all client cost metrics, such as Client Cost, Client Cost eCPM, and Client Cost Viewable eCPM"
      - "Upload, create, edit, and delete creatives and use the format gallery"
      - "Creative admin users have the same access and limitations as creative users"
      - "Partner client users can't view details related to linked partners or advertisers, billable cost, or platform fees throughout Display & Video 360"
      - "The default revenue model is viewable, but it cannot be changed"
      - "Partner client users can view and edit partner revenue or fees at line item level"
      - "can only update user permissions for other partner client users"
      - "You can have one user role per partner and/or advertiser you have access to"
      - "All of your user roles across the partners and advertisers you have access to must be within the same family of roles"
      - "You could not have creative admin access to advertiser 456"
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
| **Partner client** | `STANDARD_PARTNER_CLIENT` | Campaign, creative and report work, without seeing revenue models or markups. Cannot change users or see billing. Advertiser level only. Also hides linked partners and advertisers, billable cost and platform fees[^4] |
| Partner client, admin version | `ADMIN_PARTNER_CLIENT` | The same work, also without revenue models or markups, plus viewing billing and managing other users of this role. Partner level only |

Google's two pages disagree about Partner client. The help page says these users can see the default revenue model without changing it, can view and edit partner revenue or fees on line items, and can manage other partner client users.[^4] The API reference says they see no revenue models, markups or other reseller-sensitive fields, and gives user management to the admin version only.[^1] Open a test account with the role before you give it to a client.

## Rules

- A person has one role per partner or advertiser.[^4] To change it through the API, remove the old role in the same request.[^3]
- All of a person's roles must come from the same family: standard, client-safe, creative, planning-limited or partner client. You cannot make someone Standard on one advertiser and Creative on another.[^4]
- Only Admin, Standard and Read only can use the [API](doc:display-video-360/reference/apis).[^2]

## What to give

Standard at advertiser level for traders, Read only or Reporting only for analysts, and Admin for two or three people at the partner. For clients who only read results and should not see your fees, use Reporting only – limited. Partner client is for clients who work in the account, but test what it shows of your fees first.
