---
title: Remove a user
summary: In Business, then Users, choose the member and select Edit, then Remove business access to take away everything, or remove just one ad account role; also delete any conversion access tokens they had.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/Add-users-to-a-Reddit-Ads-account
    quotes:
      - "You'll need to be an administrator to manage user roles."
      - "Your members can be managed in Business > Users"
      - "Revoke business access with Edit > Remove business access"
      - "Revoking business access will cause this member to lose access to all assets and permissions in your business."
      - "Change this member's role. You can also use this to revoke their access to this account."
  - url: https://business.reddithelp.com/articles/Knowledge/conversion-access-token
    quotes:
      - "A conversion access token is a non-expiring secure key"
      - "can be used by any Pixel in the Business where it was generated"
      - "Deleting a conversion access token will remove access for everyone using that token."
      - "In the Reddit Events Manager, select Conversions API in the navigation sidebar."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/business/system-users
    quotes:
      - "loses access, changes roles, or leaves the organization and their account is deactivated, the integration may stop working"
  - url: https://business.reddithelp.com/articles/Knowledge/partner-sharing
    quotes:
      - "Disbanding a partnership will revoke access to all shared assets and turn off ads"
      - "You can manage what you've shared in Business > Partners."
order: 4
---

You must be a business admin.[^1]

1. Open [[fact:reddit-ads#users_path]] and find the member.
2. To remove them entirely, choose **Edit → Remove business access**. They lose every asset and permission in the business.[^1]
3. To remove only one ad account, use **Edit role** and revoke their access to that account.[^1]

## Before you remove them

Find out which reporting or campaign tools they connected. A tool authorized through a person's Reddit account may stop working when that person loses access.[^3] Reconnect it first, ideally through a [System User](doc:reddit-ads/admin/add-users#software-and-agencies).

## Also do

- **Conversion access tokens.** These do not expire and work for any pixel in the business. If the person could have copied one, give your server a new token, then delete the old one in **Events Manager → Conversions API**. Deleting cuts off everything that uses it.[^2]
- **Posting profile.** If they knew the password of the Reddit account your ads are posted from, change it.
- **Partners.** Someone from an agency is removed by the agency's own admin. Ending the partnership under **Business → Partners** removes the whole agency, and turns off ads that depend on shared assets.[^4]
