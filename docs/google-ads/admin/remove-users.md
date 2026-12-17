---
title: Remove a user
summary: An Admin opens Access and security and chooses Remove access next to the person. Also check manager links, GA4 and Tag Manager, which grant access separately.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/6372672
  - https://support.google.com/google-ads/answer/9978556
  - https://support.google.com/google-ads/answer/16891189
order: 4
---

1. Open [[fact:google-ads#access_path]]. You must be an Admin.
2. Find the person and, in the **Actions** column, choose **Remove access**.

Removal takes effect when it is saved, or after a second Admin approves it if the account has [[fact:google-ads#mpa_admin_threshold]]. Campaigns, reports and changes the person made stay.

## When someone leaves

- **Remove them here** and from every other Google Ads account they had.
- **Manager accounts.** If they had access through an agency's or your own manager account, remove them there too, or unlink the manager.
- **Linked products.** Google Analytics, Tag Manager and Merchant Center have their own users. Remove them in each: [GA4](doc:google-analytics/admin/remove-users), [Tag Manager](doc:google-tag-manager/admin/remove-users).
- **Scripts and API tools.** Anything authorized with the person's Google Account acts with their access. Move it to an account your organization controls before removing them, or it stops working.
- **Payments profile.** Billing contacts live in Google Payments; ask the profile's primary contact to remove them.

## The last Admin

Do not remove an Admin until another Admin is in place. Google warns that a single Admin is a risk; with none, nobody can add users.
