---
title: Add, change and remove users
summary: An Admin invites people under Administration, Account access and settings, and picks a role or custom permissions; agencies are better linked through a manager account than invited one by one.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/overview.md
    quotes:
      - "Administration → Account access and settings → invite user → Custom → Event Manager → Edit"
      - "Manager-account-level invites offer only coarse roles with no Custom option."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/permissions.md
    quotes:
      - "plus the ability to change payment settings and add or remove users"
      - "to invite another user account to the advertising account and determine the permission level of that user account"
      - "For seller accounts, admin users can manage granular permissions in Seller Central after inviting another user."
      - "Requests will receive a 401 Unauthorized response if the authorizing account does not have the required permissions."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/get-started.md
    quotes:
      - "Advertiser invites you to their ad console account via the email address"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/mcp/skills/skills-library/user-invitations.md
    quotes:
      - "listing pending invitations, checking invitation status, revoking or resending invitations, and redeeming invitations"
      - "Invitations are scoped to a single account per request."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/mcp/skills/skills-library/user-permissions.md
    quotes:
      - "viewing and updating granular permissions, checking role assignments (Admin, Editor, Viewer), and removing user access"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/authorization/refresh-tokens.md
    quotes:
      - "refresh tokens issued on or after July 30, 2026 expire 365 days from the date of advertiser consent"
      - "Refresh tokens issued before July 30, 2026 do not have a fixed expiration"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/account-setup-and-data-sharing.md
    quotes:
      - "In the Amazon Ads console, go to Account access and settings."
      - "Requests to link an account you do not administer must be approved by an admin of that account."
order: 3
---

You need to be an [Admin](doc:amazon-ads/admin/roles) on the account.[^2]

1. Go to **Administration → Account access and settings** and choose to invite a user.[^1]
2. Enter the person's email address.[^3]
3. Pick Viewer, Editor or Admin, or choose **Custom** and set each area.[^1][^5]
4. Send the invitation. It stays pending until the person accepts it, and you can resend or revoke it meanwhile.[^4]

Invite on the advertiser account if you need custom permissions. An invitation to a manager account offers only the broad roles.[^1] For seller accounts, set the details in Seller Central after inviting.[^2]

We could not see the 2026 console ourselves, so button names inside that screen may differ slightly.

## Change or remove someone

Roles and permissions are edited, and access removed, for each person on each account.[^5] Make sure a second Admin exists before you remove or downgrade one.

Removing people promptly matters more here than in most ad platforms, because API connections depend on them. An API call succeeds or fails on the permissions of the person who authorized the app,[^2] which has two effects:

- Removing the person who connected your reporting tool or conversion feed stops that connection. Have someone else authorize it first.
- A forgotten connection can outlive the job. Refresh tokens issued before 30 July 2026 have no fixed expiry. Newer ones last 365 days from consent, so somebody has to approve them again every year.[^6]

## Agencies

Link the agency's manager account to your advertiser account under **Account access and settings → Account links**.[^7] The agency manages its own staff, and unlinking it removes all of them at once. Your Admin has to approve a link the agency requests.[^7]
