---
title: Remove a user
summary: Check which integrations use the departing person's handle before revoking X Ads access. Move conversion reporting to a continuing user first.
status: reviewed
checked: 2026-12-29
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

## Check the replacement connection

For a planned handover, record the time you switch the integration to the new credentials. Check the response to the next legitimate conversion request sent after that time. An earlier success in a dashboard can belong to the old connection. Keep the account ID and response status in the handover notes and leave out tokens and customer details.

If you need to revoke access immediately, disable the old connection and record when reporting stopped. Use that timestamp to identify the gap once the replacement is running.

## Remove the access

1. Sign in at ads.x.com as an Account administrator, the only level that can remove users.[^2]
2. Open [[fact:x-ads#access_path]].[^1]
3. Choose **Edit access** and locate the person's handle.[^1] Confirm that you have the right ads account before revoking access.

X documents how to change a role and save it, but the guide does not identify the final removal control.[^1] After revocation, reopen the access list and confirm that the handle is gone.
