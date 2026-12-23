---
title: Remove a user
summary: Remove the person from their Analytics product profiles in Admin Console, then transfer their projects, segments and scheduled reports under Admin → All Admin → Analytics users & admin.
status: proven
checked: 2026-12-22
sources:
  - url: https://helpx.adobe.com/business/enterprise/products-entitlements/manage-product-profiles/remove-users.html
    quotes:
      - "Select the product profile name, and then navigate to Users."
      - "Select the checkboxes next to the users or user groups you want to remove."
      - "Select Remove Users."
      - "This action does not remove users from your organization in the Admin Console."
  - url: https://helpx.adobe.com/enterprise/using/manage-users-individually.html
    quotes:
      - "In the Admin Console, go to Users > Users."
      - "The users are removed from the Admin Console, and all permissions and access to services conferred by the organization are revoked."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/user-management/user-migration/c-migration-tool.md
    quotes:
      - "Preserving the account enables the transferring assets, such as segments, calculated metrics, scheduled reports, projects, and so on."
      - "The Adobe Admin Console does not support user expiration or asset transfer."
      - "Once the expiration date is met, the user will not be able to access Analytics"
      - "They can still log into CX Enterprise, they just won't be able to click into Analytics."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/user-management/users-assets.md
    quotes:
      - "[!UICONTROL All Admin] >  [!UICONTROL Analytics users & admin]"
      - "This action is only available when selecting one user."
      - "Select **[!UICONTROL Transfer]** to complete the transfer."
      - "You can set an expiration date for using legacy Adobe Analytics login for the selected users."
order: 4
---

## 1. Take away access

If the person is staying in the company but should lose Analytics, remove them from every Analytics profile:[^1]

1. In [[fact:adobe-analytics#admin_console]], open **Products → Adobe Analytics** and select the profile.
2. Open **Users**, tick the person, select **Remove Users** and confirm.
3. Repeat for each Analytics profile. One that is left still grants its rights.

If they have left, go to **Users → Users**, tick them and select **Remove Users**. That revokes everything the organization gave them.[^2]

If they published tags, also check [their access to Tags](doc:adobe-analytics/admin/roles), which is a separate product, and any API credentials they created.

## 2. Keep their work

A user deleted in Admin Console is marked **expired** in Analytics, but the account remains so that its projects, segments, calculated metrics and scheduled reports can be handed over. Admin Console cannot do that part;[^3] Analytics can:[^4]

1. Open **Admin → All Admin → Analytics users & admin**.
2. Select the one user. The action is not offered for several at once.
3. Choose **Transfer assets**, pick the items, and click **Transfer**.

Do it soon, so scheduled reports have an owner who can change them.

## Temporary access

For contractors, set an end date with **Set expiration** on the same screen.[^4] After it, they can still sign in to Adobe but cannot open Analytics.[^3] The screen describes this as the expiry of the legacy Analytics login, so check that it worked, and remove the profile as well when the work ends.
