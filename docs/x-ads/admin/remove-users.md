---
title: Remove a user
summary: As an Account administrator, open Edit access to account from the account name at the top right of ads.x.com and remove the person's handle, after moving any API token or developer app that depends on it.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
  - url: https://docs.x.com/x-ads-api/campaign-management/reference
    quotes:
      - "Full access to modify campaigns and view stats, including the ability to add or remove users and change settings"
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "Any user tokens used with the Conversion API must be for users with AD_MANAGER or ACCOUNT_ADMIN access level"
      - "there is no way to transfer those credentials"
order: 4
---

## Before you remove someone

- **Conversion API.** If your own code uses a token from their handle, that handle must stay an Account administrator or Ad manager.[^3] Issue a new token from a handle the company controls first.
- **Developer app.** If the Ads API app was registered under their handle, its credentials cannot be moved to another one.[^3] Plan a new app.
- **The brand's password.** If they knew it, change it. Removing their handle does not affect a login they already have.

## Remove the access

1. Sign in at ads.x.com as an Account administrator, the only level that can remove users.[^2]
2. Open [[fact:x-ads#access_path]].[^1]
3. Find the person's handle, remove their access and save.

We could not confirm X's exact button label for removal.
