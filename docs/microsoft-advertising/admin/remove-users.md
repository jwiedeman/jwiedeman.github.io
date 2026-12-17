---
title: Remove a user
summary: A Super Admin or Standard User opens User management and deletes the person's tile. A primary contact must be replaced first, and agency access is removed by unlinking.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
  - https://learn.microsoft.com/en-us/advertising/customer-management-service/deleteuser?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutagencyclientprocess
order: 4
---

1. If the person is an account's **primary contact**, first choose another under **Settings → Account settings**, edit, **Primary contact**.
2. Open [[fact:microsoft-advertising#users_path]].
3. Find the person's tile and select **delete**.

Standard Users can remove Standard Users, Advertiser Campaign Managers and Viewers. Only a Super Admin can remove a Super Admin.

## When someone leaves

- **Agency staff** working through a client link are usually not in your user list. Remove the agency by unlinking it under **Settings → Direct managers → Unlink**, or ask the agency to remove the person.
- **API tools and scripts** authorized with the person's login stop working once they are removed. Move them to a login your organization controls first.
- **Shared UET tags and audiences** belong to the customer, not the person, and keep working.
- **Linked products** such as Microsoft Clarity, Merchant Center and LinkedIn have their own access lists.

## The last Super Admin

Make sure another Super Admin exists before removing one. Without any, nobody can manage billing or appoint a new Super Admin, and you are left asking Microsoft Advertising support.
