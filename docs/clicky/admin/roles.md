---
title: Roles
summary: Clicky has the main account plus sub-users, each given read-only or admin access per site; admins can change everything except deleting the site, and sub-users need a paid plan.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/faq/features/sub-users
  - https://clicky.com/help/faq/features/sub-users/how-many
  - https://clicky.com/help/faq/features/sub-users/cant-login
  - https://clicky.com/help/faq/account/sites/delete
  - https://clicky.com/help/pricing
order: 2
---

| Who | Can do |
|---|---|
| **Main account** | Everything: billing, sites, sub-users, deleting sites |
| **Sub-user, admin** on a site | View reports and change any preference, set up goals and the rest, but not delete the site |
| **Sub-user, read-only** on a site | View reports only |

Access is set per site, so one sub-user can be admin on one site and read-only on another, and see nothing of the rest.

## Limits

- You can create as many sub-users as your plan allows sites: 10 on Pro and Pro Plus, 30 on Pro Platinum.
- Sub-users are a paid feature. If the main account's subscription lapses, sub-users see "Master account no longer has access to sub-user functionality" and cannot log in.
- Clicky's help describes no single sign-on.

An admin sub-user can see each site's **sitekey** in site preferences, which gives read access to the API, and the admin sitekey, which can write data. Give admin only to people who need it.

To add people, see [Add and remove users](doc:clicky/admin/add-users).
