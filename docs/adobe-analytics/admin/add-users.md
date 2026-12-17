---
title: Add a user
summary: In Adobe Admin Console, click Assign Users on the Adobe Analytics product, enter the person's email, choose a product profile and save.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/admin-roles-in-analytics.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/home.md
order: 3
---

You need to be a system admin, an Analytics product admin, or an admin of the product profile you are adding to.

1. Go to [[fact:adobe-analytics#admin_console]] and sign in.
2. Click the **Products** tab. On the **Adobe Analytics** tile, click **Assign Users**.
3. Enter the person's email address.
4. Choose the [product profile](doc:adobe-analytics/admin/roles) that matches what they should see. Create one first if none fits.
5. Click **Save**.

They then sign in at [experience.adobe.com](https://experience.adobe.com) and choose your organization if they belong to several.

## Change what someone can do

Add them to another profile, or remove them from one, in the same place. Permissions are the union of all their profiles, so removing one profile does not remove rights another still grants. To change what a whole team can do, edit the profile's permissions instead of each user.

## If it does not work

- **The Analytics tile is grey or missing.** The person is in no Analytics profile, or the profile has no report suite.
- **They can sign in but see no projects.** The profile lacks **Workspace Project Access**, or nobody has shared a project with them.
- **A report suite is missing from the list.** It is not in any of their profiles. Auto-include on the Report Suites category avoids this for admin profiles.
- **They need Tags too.** Data Collection is a separate product in Admin Console. Add them to an Experience Platform Launch profile as well.

## Agencies and contractors

Add each person by their own address. Shared logins make it impossible to see who changed what or to remove one person. Give agencies a profile limited to a virtual report suite for their work.
