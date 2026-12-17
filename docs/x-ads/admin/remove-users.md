---
title: Remove a user
summary: As an Account administrator, open Edit access to account from the account name at the top right of ads.x.com and remove the person's handle; also check for Conversion API tokens issued in their name.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
  - https://docs.x.com/x-ads-api/measurement/web-conversions
order: 4
---

1. Sign in at ads.x.com as an Account administrator.
2. Open [[fact:x-ads#access_path]].
3. Find the person's handle, remove their access, and save.

We could not read X's exact button label for removal; it is on the same screen as **Add access**.

## Before you remove someone

- **Conversion API.** If the integration uses a token from their handle, it needs a token with Account administrator or Ad manager access. Move it to a company-controlled handle first, or conversions will stop arriving.
- **Developer app.** If the Ads API app was registered under their handle, its credentials cannot be moved to another handle. Plan a new app.
- **Brand handle password.** If they knew it, change it and turn on two-factor authentication.
