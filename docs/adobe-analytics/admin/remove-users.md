---
title: Remove a user
summary: Remove the person from their Analytics product profiles in Admin Console, then transfer their projects, segments and scheduled reports under Admin → All admin → Analytics users & admin.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/user-management/users-assets.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/user-management/user-migration/c-migration-tool.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
order: 4
---

## 1. Take away access

1. In [[fact:adobe-analytics#admin_console]], open **Products → Adobe Analytics**.
2. Remove the person from every Analytics product profile, or remove them from the organization under **Users** if they have left the company.
3. Do the same for **Experience Platform Launch** if they could publish tags, and revoke any Developer Console credentials they created.

## 2. Keep their work

In Analytics, a user deleted in Admin Console is marked **expired**, not erased, so their assets can still be handed over:

1. Open **Admin → All admin → Analytics users & admin**.
2. Select the one user.
3. Choose **Transfer assets**, pick the items (projects, segments, calculated metrics, scheduled reports and others) and the new owner, and click **Transfer**.

Do it soon, so scheduled projects have an owner who can change them. A project's share links move only when the project does.

## Temporary access

For contractors, set an end date in **Analytics users & admin → Set expiration**. After that date they cannot open Analytics, though their Adobe account itself stays active.
