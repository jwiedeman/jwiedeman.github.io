---
title: Add, change and remove users
summary: An Admin invites people by the email of their Amazon login and picks Viewer, Editor, Admin or custom permissions; agencies are better linked through a manager account than invited one by one.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/permissions
  - https://advertising.amazon.com/library/guides/advertiser-account
  - https://advertising.amazon.com/API/docs/en-us/mcp/skills/skills-library/user-invitations
  - https://advertising.amazon.com/API/docs/en-us/mcp/skills/skills-library/user-permissions
  - https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/manager-accounts
order: 3
---

You must be an Admin on the account.

1. Open the account's user management screen. Amazon's guides call this area **Access and settings**; we could not confirm the exact label in the 2026 Amazon Ads Agent interface.
2. Choose to invite a user.
3. Enter the email address the person uses to sign in to Amazon.
4. Pick [Viewer, Editor or Admin](doc:amazon-ads/admin/roles), or set custom permissions.
5. Send the invitation. The person must accept it before access starts. Pending invitations can be resent or revoked.

Sellers: invite the user in Amazon Ads, then set their detailed permissions in Seller Central.

You can invite at the manager account level, which covers every linked advertiser, or on one advertiser account.

## Change a role

Open the same screen, select the person and change the role or permissions. The change applies to the console and to any API app that person authorized.

## Remove a user

Select the person and remove their access. Do this the day someone leaves: an API refresh token they created keeps working with their permissions until their access is removed.

Before removing or downgrading an Admin, make sure someone else is an Admin.

## Agencies

Link the agency's manager account to your advertiser account and choose Editor or Viewer for it. The agency then manages its own staff, and you remove the whole agency by unlinking it. Inviting agency staff one by one leaves you to remove each person later.

These steps can also be done through the Amazon Ads API and its MCP server, which have tools to invite, list, update and remove users.
