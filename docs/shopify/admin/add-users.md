---
title: Add a user
summary: Give someone their own login to the Shopify admin, one at a time or from a CSV file. Needs the Grow plan or higher.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.shopify.com/pricing
    quotes:
      - "Additional staff accounts 5 15 Unlimited"
      - "Up to 5 staff accounts"
      - "Up to 15 staff accounts"
  - url: https://changelog.shopify.com/posts/unified-pos-staff-management
    quotes:
      - "Set up POS users, assign roles, and manage PINs in Settings > Users instead of the POS channel"
      - "Staff management for your entire team—POS and admin users—is now unified in Settings > Users"
      - "Give staff members as many roles as they need"
      - "Suspend or deactivate seasonal staff without deleting their accounts. When they return, reactivate them"
      - "You may need to review and clean up your user and role lists as a result of this change"
  - url: https://changelog.shopify.com/posts/bulk-staff-setup-with-csv-import
    quotes:
      - "bulk create admin or POS staff accounts with assigned PINs and suspend or reactivate existing users in one upload"
      - "go to Settings > Users > Import in Shopify Admin. Download the sample CSV template there"
  - url: https://www.shopify.com/legal/terms
    quotes:
      - "Each Staff Account must include a full legal name and a valid email account"
      - "is responsible for the actions of others accessing the Account"
  - url: https://shopify.dev/docs/storefronts/themes/tools/collaborator-accounts
    quotes:
      - "it doesn't count toward the store's staff limit"
      - "If a staff member on the store uses your organization's partner business email, then your request fails"
order: 3
---

Users are added under **[[fact:shopify#users_path]]**, which holds admin staff and point of sale staff in one list.[^2]

## Before you add anyone

- **Check that there is a free place.** Basic has none, Grow has [[fact:shopify#users_grow]] and Advanced [[fact:shopify#users_advanced]], not counting the owner.[^1] See [plans](doc:shopify/admin/plans).
- **Use a collaborator account for an agency or freelancer.** It does not count toward the limit.[^5] Do not add an agency's Shopify Partner address as staff: that blocks its own access request.[^5] [Collaborators](doc:shopify/admin/collaborators) has the steps.
- **Choose the role first.** A person can have several roles,[^2] so give the narrow ones that fit the job. [Roles](doc:shopify/admin/roles) has a starting list.

## Add one person

1. Go to **[[fact:shopify#users_path]]** and add the person with their own work email. Shopify's terms require a full legal name and a valid email for each account,[^4] so a shared address such as `team@` is a poor choice.
2. Assign one or more roles.
3. Ask the person to log in and open the pages they need. If one is missing, add a role or a permission. Do not hand over a broader role to save time, because the store owner is responsible for what every user does.[^4]

## Add many people

1. Go to **[[fact:shopify#users_path]] → Import** and download the sample CSV file.[^3]
2. Fill in one row for each person. Match returning employees to the existing user list before creating accounts.
3. Count the rows for each action. If the staffing plan calls for eight returning cashiers and two new hires, expect eight reactivations, two new accounts and no suspensions. Resolve any difference before uploading.
4. Upload the file and compare the resulting user list with the roster. Check the assigned store and role for anyone who changed jobs.

The same file can create admin and point of sale accounts, assign PINs for point of sale, and suspend or reactivate people you already have.[^3] For staff who come back every season, reactivate the suspended account and keep its history instead of making a new one.[^2]
