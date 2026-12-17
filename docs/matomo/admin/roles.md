---
title: Roles
summary: Matomo gives each user a role per website (View, Write or Admin), plus optional Tag Manager capabilities; Super Users control the whole instance and there are no custom roles.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/general/faq_70/
  - https://matomo.org/faq/general/faq_26910/
  - https://matomo.org/faq/general/faq_69/
  - https://matomo.org/faq/general/faq_35/
  - https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
  - https://matomo.org/faq/general/what-is-the-billing-owner-permission-in-matomo/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/UsersManager/lang/en.json
  - https://github.com/matomo-org/tag-manager/tree/5.x-dev/Access/Capability
  - https://matomo.org/changelog/matomo-6-0-0/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
order: 2
---

Roles are given per website. One person can be Admin on one site, View on another and have no access to a third.

| Role | Can | Cannot | Give it to |
|---|---|---|---|
| **View** | Read every report for the site, manage their own settings, and create segments (allowed for View by default in `config.ini.php`) | Change anything | Most people |
| **Write** | Also create and delete goals, funnels, heatmaps, session recordings, forms and A/B tests; use Tag Manager | Edit the website settings or manage users | Analysts and implementers |
| **Admin** | Also edit the website's settings, add users and give them View, Write or Admin on that site, delete visits with GDPR Tools, invalidate reports, publish Tag Manager containers | Add websites, manage plugins, change global settings | Site owners, agency leads |
| **Super User** | Everything, on every site: add sites, install plugins, change system settings, manage all users and other Super Users | Nothing | Two people at most |

"No access" means the user has no role on that site.

## Tag Manager capabilities

On top of a role, a user can be given capabilities. Today all of them belong to Tag Manager:

| Capability | What it allows | Comes with |
|---|---|---|
| Tag Manager: Write | Manage containers, tags, triggers, variables and versions | Write, Admin |
| Publish Live Container | Publish to the Live environment | Admin |
| Use Custom Templates | Use Custom HTML and other templates that run arbitrary code on your site | Admin |

A capability needs at least the View role. The custom-template capability lets someone run any script on your visitors' browsers, so treat it like access to the site's code.

## Other access

- **Anonymous** is a built-in user that stands for anyone not logged in. Giving it View on a site makes those reports public.
- **Billing Owner** (Cloud only) manages the subscription and invoices. It is separate from report access, and only another Billing Owner can grant it.
- **API tokens** act with their owner's rights. From Matomo 6, each token can be given its own lower access level, so a reporting integration can be read-only.

## What you cannot do

Matomo has no custom roles; only the ones above. Because View means "all reports", a View user sees every report for the site, including ecommerce revenue and visitor logs with user IDs and IP fragments. If that matters, keep personal data out of Matomo or limit who gets View.

An Admin only sees users who already have access to one of their sites. When an Admin tries to invite someone who exists elsewhere in the instance, Matomo says the user exists; use **Add existing user** instead. How is on [Add a user](doc:matomo/admin/add-users).
