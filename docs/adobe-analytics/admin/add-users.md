---
title: Add a user
summary: Adobe Analytics users are added in Adobe Admin Console, not in Analytics. Open Products, click Assign Users under Adobe Analytics, enter the email, pick a product profile and save.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/admin-roles-in-analytics.md
    quotes:
      - "Under the Adobe Analytics tile, click **[!UICONTROL Assign Users]**."
      - "Enter the email address you would like to give full Analytics access to, and assign them the newly created full admin access profile."
      - "Under the [!UICONTROL Experience Platform Launch] tile, click **[!UICONTROL Assign Users]**."
      - "A Product Administrator manages a product in Admin Console, as well as user entitlements to that product."
      - "These users can add or remove users to a product profile"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/home.md
    quotes:
      - "Adobe Admin Console is located at [adminconsole.adobe.com]"
  - url: https://helpx.adobe.com/enterprise/using/manage-users-individually.html
    quotes:
      - "Learn how system, product, product profile, and user group admins can add, edit, and remove users one at a time in the Adobe Admin Console."
      - "If you assign an admin role or a product profile, the user receives an email notification."
      - "You can add up to 10 users at a time."
  - url: https://helpx.adobe.com/enterprise/using/manage-product-profiles.html
    quotes:
      - "A single user can be assigned to multiple product profiles across different products."
      - "ensures the user receives the combined entitlements from all their profiles"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-a-report-suite.md
    quotes:
      - "After logging in to CX Enterprise, the Analytics icon is greyed out."
      - "This means that your account has not been granted the correct permissions to Analytics."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
    quotes:
      - "The product profile must have access to at least one report suite"
      - "The product profile must belong to the Analytics Tools permission item **Workspace Project Access**."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/analytics-tools.md
    quotes:
      - "Grants access to Admin > All admin > Company settings > Hide Report Suites."
      - "Grants the ability to hide any report suite in the organization, regardless of their report suite access."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/first-admin-guide.md
    quotes:
      - 'The first admin receives an email with login credentials before the contract''s start date'
      - 'Before any users can be assigned roles in Adobe Analytics, a user must be assigned as a first admin'
      - 'accurate before the contract is signed is highly recommended'
order: 3
---

To add a user to Adobe Analytics, go to Adobe Admin Console, click **Assign Users** under **Adobe Analytics**, enter the person's email and choose a product profile.[^1] You need to be a system admin, an Analytics product admin, or an admin of the product profile you are adding to.[^3]

1. Go to [[fact:adobe-analytics#admin_console]] and sign in.[^2]
2. Click the **Products** tab. Under the **Adobe Analytics** tile, click **Assign Users**.[^1]
3. Enter the person's email address.
4. Choose the [product profile](doc:adobe-analytics/admin/roles) that matches what they should see. Create one first if none fits.
5. Click **Save**.

Adobe emails the person when they are given a profile. The general **Users → Add Users** screen does the same job for up to 10 people at a time.[^3]

## Change what someone can do

Add them to another profile, or [remove them from one](doc:adobe-analytics/admin/remove-users). People get the combined rights of all their profiles,[^4] so taking one away does not remove a right that another still grants. To change what a whole team can do, edit the profile instead of each user.

## Find the right screen

User management is split between two places with similar names:

| To do this | Go to |
|---|---|
| Add or remove people, edit product profiles | **Admin Console**, [[fact:adobe-analytics#admin_console]][^2] |
| Create report suites, name eVars and events, hide a report suite | The **Admin** menu inside Analytics[^7] |

## The first account in a new company

Accounts come with a contract. Once it is signed, Adobe creates the account and emails login details to the **first admin** your company named, before the start date.[^8] That person then adds everyone else. Check the name and address you gave Adobe before you sign, and appoint a second admin as soon as you can log in.

## If it does not work

- **The Analytics icon is grey.** The account lacks the right permissions.[^5] A single profile must contain both a report suite and **Workspace Project Access**.[^6]
- **A report suite is missing from the list.** Either none of their profiles includes it, or an administrator has hidden it under **Admin → All admin → Company settings → Hide Report Suites**.[^7]
- **They need Tags too.** Assign them a profile under the separate **Experience Platform Launch** product.[^1]

## Agencies and contractors

Add each person by their own address. With a shared login you cannot see who changed what, or remove one person. Give agencies a profile limited to a virtual report suite for their work.
