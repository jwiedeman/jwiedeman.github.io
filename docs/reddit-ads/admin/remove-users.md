---
title: Remove a user
summary: In Business, then Users, choose the member and select Edit, then Remove business access to take away everything, or remove just one ad account role; also delete any conversion access tokens they had.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/Add-users-to-a-Reddit-Ads-account
  - https://business.reddithelp.com/articles/Knowledge/conversion-access-token
order: 4
---

You must be a business admin.

1. Open [[fact:reddit-ads#users_path]] and find the member.
2. To remove them entirely, choose **Edit → Remove business access**. They lose every asset and permission in the business.
3. To remove only one ad account, use **Edit role** on that account and revoke the role.

## Also do

- **Conversion access tokens.** These do not expire and work for any pixel in the business. If the person could have copied one, delete it in **Events Manager → Conversions API** and issue a new one to your server. Deleting a token cuts off everyone using it.
- **Posting profiles.** If they knew the password of the Reddit account used as the ad profile, change it and turn on two-factor authentication.
- **Partners.** If they came from an agency, ask the agency's admin to remove them, or end the partnership.
