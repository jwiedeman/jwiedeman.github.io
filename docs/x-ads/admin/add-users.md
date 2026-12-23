---
title: Add a user
summary: As an Account administrator, choose the account name at the top right of ads.x.com, then Edit access to account, then Add access, enter the person's X handle and pick a level.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "Full access to modify campaigns and view stats, including the ability to add or remove users and change settings"
      - "This is only available for users with ACCOUNT_ADMIN, AD_MANAGER, or CREATIVE_MANAGER access."
  - url: https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
    quotes:
      - "Each advertising account can grant permission to one or more X user accounts."
      - "Making requests on behalf of an Advertiser (recommended)"
      - "Ads API developers should never request that our X advertisers share their login credentials."
order: 3
---

People get access through their own X handle.[^3] Only an Account administrator can add them.[^2]

1. Sign in at ads.x.com as an Account administrator.
2. Open [[fact:x-ads#access_path]].[^1]
3. Click **Add access** and enter the person's X handle.[^1]
4. Choose a [level](doc:x-ads/admin/roles). For an Account administrator, Ad manager or Creative manager, decide whether they may also [write posts as the brand](doc:x-ads/admin/roles#writing-posts-as-the-brand).
5. Save.

## Agencies and developers

Add each agency person by their own handle, never by sharing the brand's password.

A developer who builds an integration can be added the same way and use their own token. X recommends the other route, where the advertiser authorizes the developer's app instead.[^3]
