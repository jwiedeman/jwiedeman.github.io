---
title: Roles
summary: A Business Center member is Admin or Standard, with an optional finance role, and gets Admin, Operator or Analyst access to each ad account separately.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/about-business-center-roles-and-permissions
    quotes:
      - 'Basic roles are Admin and Standard. Admins have full access to all system functions, and Standard members work on the accounts and assets they''re given.'
      - 'You''ll need to assign an Advanced role to your Business Center Admins to view or manage finances.'
      - 'Yes, with Finance Manager/Analyst role'
      - 'Can view, edit, and pay invoices.'
      - 'Can only view and download.'
      - 'Manage Business Center verification'
      - '2-step verification'
      - 'Yes, only assigned ones'
  - url: https://ads.tiktok.com/help/article/about-assets-and-asset-level-permissions?lang=en
    quotes:
      - 'the table below demonstrates the different ad account access levels that an admin member can assign to other members'
      - 'Manage Audiences Yes Yes No Manage finance Yes Yes No Manage ad account settings Yes No No'
      - 'The levels of access that admins can assign vary by account or asset type.'
      - 'Admin members have full control over accounts and assets, while Standard members can only view and access the accounts and assets they''ve been assigned to.'
  - url: https://ads.tiktok.com/help/article/add-users-tiktok-business-center?lang=en
    quotes:
      - 'Members assigned this permission won''t be able to toggle off the "Only show as ads" setting in Ads Manager when creating Spark Ads'
  - url: https://ads.tiktok.com/help/article/how-to-assign-accounts-or-assets-to-partners-in-business-center
    quotes:
      - 'Your partners will now be able to access and manage the assigned accounts and assets according to the permissions you have set.'
  - url: https://ads.tiktok.com/resources/help/article/remove-a-tiktok-business-center-partner
    quotes:
      - 'Once partners are removed from the TikTok Business Center, they will no longer have access to the assets or accounts that were previously assigned to them.'
order: 2
---

Access has two layers: a role in the Business Center, then a permission on each asset.

## Business Center roles

TikTok has two basic roles and two finance roles that are added to them.[^1]

| Role | Can do |
|---|---|
| **Admin** | Add and remove members and partners, create ad accounts, share assets, manage business verification, turn 2-step verification on or off |
| **Standard** | Work on the accounts and assets assigned to them, and view reports |
| **Finance Manager** | Allocate balances and credit lines, manage payment methods and billing groups, pay invoices |
| **Finance Analyst** | View and download transactions and invoices |

An Admin cannot see or manage the money without a finance role as well.[^1]

TikTok's pages disagree on whether an Admin needs to be assigned to an ad account or pixel to work on it. The roles page (August 2025) says that Admins, too, manage "only assigned ones".[^1] The permissions page (March 2026) says that Admins have full control over accounts and assets.[^2] If a new Admin cannot open an ad account, assign it to them.

## Ad account permissions

An Admin chooses one of three levels per person and ad account.[^2]

| Action | Admin | Operator | Analyst |
|---|---|---|---|
| View ads and reports | Yes | Yes | Yes |
| Create and edit ads | Yes | Yes | No |
| Manage audiences | Yes | Yes | No |
| Manage finance | Yes | Yes | No |
| Change ad account settings | Yes | No | No |

Give Analyst to anyone who only reads results and Operator to people who run campaigns. Operator includes finance on that ad account, so it is not a harmless default.

Other assets have their own levels.[^2] The one to watch is a TikTok account: **Only show as ads** stops a member from publishing ad posts to your public profile when they make Spark Ads.[^3]

## Agencies

Share assets with an agency as a **partner**, not by adding its staff as members. The agency gets the permissions you set,[^4] and removing the partner ends its access to everything you shared in one step.[^5] The steps are under [add a user](doc:tiktok-ads/admin/add-users#agencies).
