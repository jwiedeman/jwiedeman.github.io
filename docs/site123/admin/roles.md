---
title: Roles and permissions
summary: "Staff are either Admin, with full control of the site, or Custom, limited to the modules you choose."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/3221372-add-staff-members-to-your-website
    quotes:
      - "Gives the staff member the same access as the Website Administrator"
      - "Lets you limit access by module and permission level."
      - "Available modules depend on what's enabled on your website."
      - "Manage the module\nManage the module's activities"
      - "With Custom permissions, you must select at least one module."
      - "Staff members do not have permission to perform these actions."
      - "In your account dashboard, go to Settings and then click on Staff from the side menu."
      - "Click Edit next to their name."
  - url: https://www.site123.com/support/7168957-add-plugins-or-custom-code
    quotes:
      - "Both options are managed from the same place in your editor."
order: 3
---

SITE123 has two permission levels for staff, plus the account that owns the site.[^1]

| Level | Can do |
|---|---|
| Account owner | Everything, including the package, the domain and the owner's profile |
| Admin | Everything on the website: edit all sections, add and remove content |
| Custom | Only the modules you select |

Neither staff level can renew or upgrade the package or manage the domain. Those stay with the [account owner](doc:site123/admin/access-overview).[^1]

## Set a person's level

1. In the dashboard, go to **Settings > Staff**.
2. Click **Edit** next to the person's name.
3. Under the permissions section, choose **Admin** or **Custom**.
4. For **Custom**, select at least one module.[^1]

## How Custom works

A module is a part of the site, and the list shows only what your site has enabled. Some modules offer two depths: manage the module itself, or manage only its activities.[^1] SITE123 does not define the difference. From the names, activities should mean the day-to-day records and not the setup. Test this with a second account before you rely on it.

## What is missing

SITE123 does not describe a read-only level, a way to limit someone to a single page, or an approval step before changes go live. If a person only needs to see traffic figures, share the Google Analytics property with them and leave them out of SITE123.

SITE123 also does not say which Custom permission covers **Plugins**, where [tags and custom code](doc:site123/setup/add-scripts) are managed.[^2] Anyone who can add code there can run scripts for every visitor, so check what a Custom staff member sees before you hand over access.
