---
title: Roles
summary: Extra users get one of five access levels. Admin covers the whole account; Web Designer, Billing, Stats Viewer and Summary Stats Viewer are limited to the projects you tick.
status: proven
checked: 2026-12-22
sources:
  - url: https://statcounter.com/support/set-up-multiple-users/
    quotes:
      - "This gives the user FULL access to your account including adding and deleting other users and projects."
      - "They can view stats and configure the tracking and installation code."
      - "They can view stats, view and pay billing statements and upgrade/downgrade your account."
      - "This gives the user the ability to view the projects checked under Project Access. The user can not edit billing information or configure your account."
      - "This is the most restricted access. The user can view only summary stats on the projects checked under Project Access."
order: 2
---

You choose the access level when you create the user, then tick the projects it applies to.[^1]

| Access | Can do | Projects |
|---|---|---|
| **Admin** | Everything, including adding and deleting users and projects | All |
| **Web Designer** | View stats and configure the tracking code | Ticked ones |
| **Billing** | View stats, view and pay statements, change the plan | Ticked ones |
| **Stats Viewer** | View stats | Ticked ones |
| **Summary Stats Viewer** | View summary stats only | Ticked ones |

Choose **Summary Stats Viewer** for clients and anyone else who has no reason to see visitor records, because the full reports show IP addresses and individual visits. **Billing** can change the plan for the entire account even if the person can see only one project, so it is not a harmless role to hand out.

The steps are under [add a user](doc:statcounter/admin/add-users).
