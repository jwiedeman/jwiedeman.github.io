---
title: Roles
summary: X ads accounts have five access levels, from Account administrator to Organic analyst, plus a separate permission to write promoted-only posts as the brand.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "ACCOUNT_ADMIN: Full access to modify campaigns and view stats, including the ability to add or remove users and change settings"
      - "AD_MANAGER: Full access to modify campaigns and view stats, but cannot add or remove users or change settings"
      - "CREATIVE_MANAGER: Access to modify creatives and view previews, but no access to create or modify campaigns"
      - "CAMPAIGN_ANALYST: Access to view campaigns and view stats, but no access to create or modify campaigns"
      - "Access to view organic analytics and audience insights, but no access to create, modify, or view campaigns"
      - "PARTNER_AUDIENCE_MANAGER: API-only access to view and modify data partner audiences"
      - "This is only available for users with ACCOUNT_ADMIN, AD_MANAGER, or CREATIVE_MANAGER access."
  - url: https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
    quotes:
      - "Lead exports are restricted to Account administrator, because exported files contain personal information."
      - "Any user tokens used with the Conversion API for Web must be for users with Account administrator or Ad manager account-level permissions."
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "the tokens themselves (after creation per above) can be shared to users without the AD_MANAGER or ACCOUNT_ADMIN access level for usage"
order: 2
---

X describes the levels like this:[^1]

| Level | Can do | Cannot do |
|---|---|---|
| **Account administrator** | Everything, including users and settings | |
| **Ad manager** | Create and change campaigns, see results | Manage users or change settings |
| **Creative manager** | Edit creatives, see previews | Create or change campaigns |
| **Campaign analyst** | See campaigns and results | Change campaigns |
| **Organic analyst** | See organic analytics and audience insights | See campaigns at all |

A person who only needs ad reports is a Campaign analyst. Organic analyst sounds similar but shows nothing about ads.

The API has a sixth level, `PARTNER_AUDIENCE_MANAGER`, for data partners who manage audiences.[^1]

## Writing posts as the brand

Creating promoted-only posts for the brand's handle is a separate permission. Only Account administrators, Ad managers and Creative managers can hold it.[^1] Leave it off for anyone who only runs campaigns from existing posts, because it lets them write in the brand's name.

## Tasks that need a certain level

- **Exporting leads** is limited to Account administrators, because the files contain personal data.[^2]
- **Conversion API with your own code** needs a token from an Account administrator or Ad manager.[^2] Other people may use the token once it exists.[^3] Issue it from a handle the company controls, so that it does not depend on one employee's access. The [Google Tag Manager route](doc:x-ads/setup/server-side#use-the-google-tag-manager-tag) uses a pixel token instead.
