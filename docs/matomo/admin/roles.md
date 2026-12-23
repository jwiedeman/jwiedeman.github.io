---
title: Roles
summary: Matomo gives each user a role per website (View, Write or Admin), plus optional Tag Manager capabilities. Super Users control the whole instance, and there are no custom roles.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/faq_70/
    quotes:
      - 'Users with the View permission can see all reports and create their own segments for the website(s) they have access to.'
      - 'Users cannot create, update or delete any website tracking features'
      - 'segments are only visible to them (as the segment creator) and the Matomo Superuser'
  - url: https://matomo.org/faq/general/faq_26910/
    quotes:
      - 'they can also create, update and delete website entities such as Goals, Funnels, Forms, A/B Tests, Heatmaps, Session Recordings, etc.'
      - 'cannot edit or delete the website, and they cannot add new users'
  - url: https://matomo.org/faq/general/faq_69/
    quotes:
      - 'Assign users the ‘view’ or ‘write’ or ‘admin’ permission on the website(s) they have admin permissions for.'
      - 'Edit the website settings they have admin permissions for.'
      - 'Delete visits using the GDPR privacy tools, Invalidate reports, etc.'
      - 'cannot add other websites and they cannot manage plugins or other global settings'
  - url: https://matomo.org/faq/general/faq_35/
    quotes:
      - 'adding new websites to monitor, adding users, changing user permissions, activating and deactivating plugins'
      - 'By default, there is one superuser in Matomo created during the installation process.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/UsersManager/lang/en.json
    quotes:
      - 'Roles determine what a user can do in Matomo with regard to a specific website.'
      - 'The user needs at least view access.'
      - 'you can make your statistics public by granting the view access to the anonymous user'
      - 'Choose the highest permission this token should be able to use.'
      - 'Inherit user access'
  - url: https://github.com/matomo-org/tag-manager/blob/6.x-dev/Access/Capability/TagManagerWrite.php
    quotes:
      - 'return array( Write::ID, Admin::ID );'
  - url: https://github.com/matomo-org/tag-manager/blob/6.x-dev/Access/Capability/PublishLiveContainer.php
    quotes:
      - 'return array( Admin::ID );'
  - url: https://github.com/matomo-org/tag-manager/blob/6.x-dev/Access/Capability/UseCustomTemplates.php
    quotes:
      - 'return array( Admin::ID );'
  - url: https://github.com/matomo-org/tag-manager/blob/6.x-dev/lang/en.json
    quotes:
      - 'create, delete, and manage containers, tags, triggers, and variables, versions, etc.'
      - 'Grants the ability to publish a container to the live environment.'
      - 'Grants the ability to write HTML/JavaScript that will be executed on the website.'
      - 'Use Custom Templates'
      - 'Publish Live Container'
  - url: https://matomo.org/faq/general/what-is-the-billing-owner-permission-in-matomo/
    quotes:
      - 'Matomo users with Billing Owner permissions can manage billing details and subscription settings.'
      - 'Only Billing Owners can grant Billing Owner permissions.'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'API tokens now support individual access levels allowing you to create read-only tokens without granting full user permissions.'
  - url: https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
    quotes:
      - 'No, Matomo does not currently support custom roles or permission levels.'
      - 'does not necessarily have access to Matomo’s analytics interface unless assigned separately'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'By default, any user with a "view" access for a website can create segment assigned to this website.'
      - 'adding_segment_requires_access = "view"'
order: 2
---

Roles are given per website.[^5] One person can be Admin on one site, View on another and have no access to a third.

| Role | Can | Cannot |
|---|---|---|
| **View**[^1] | Read every report for the site and create segments, which only they and Super Users see | Create or change goals, funnels, custom reports, heatmaps and the like |
| **Write**[^2] | Also create, change and delete goals, funnels, forms, A/B tests, heatmaps and session recordings | Edit the website or add users |
| **Admin**[^3] | Also edit the website's settings, give people View, Write or Admin on it, delete visits with GDPR Tools, invalidate reports | Add websites, manage plugins, change global settings |
| **Super User**[^4] | Everything on every site: add sites, manage users, install plugins | |

Give View to most people, Write to analysts and implementers, and Admin to site owners. Installation creates one Super User;[^4] make a second as a spare, and stop there.

On-Premise you can stop View users from creating segments, which add archiving work, by changing `adding_segment_requires_access` in `config.ini.php`.[^13]

## Tag Manager capabilities

A user can be given capabilities on top of a role. They need at least View.[^5]

| Capability | What it allows[^9] | Comes with |
|---|---|---|
| Tag Manager: Write | Manage containers, tags, triggers, variables and versions | Write, Admin[^6] |
| Publish Live Container | Publish to the live environment | Admin[^7] |
| Use Custom Templates | Add HTML and JavaScript that runs on your site | Admin[^8] |

Two things follow. A Write user can prepare tags but cannot put them live. And anyone with Use Custom Templates can run any script in your visitors' browsers, so treat it like access to the site's code.

## Other access

- **Anonymous** stands for anyone not logged in. Giving it View on a site makes those reports public.[^5]
- **Billing Owner** (Cloud only) manages the subscription. It does not include access to reports,[^12] and only another Billing Owner can grant it.[^10]
- **API tokens** have the access of their owner unless you set a lower **Token access level**.[^5] That setting is new in Matomo 6, and makes a read-only token possible.[^11]

## What you cannot do

There are no custom roles.[^12] Because View means every report,[^1] you cannot hide ecommerce revenue or the visitor log from one View user. If that matters, keep personal data out of Matomo or limit who gets View.

To give someone a role, see [Add a user](doc:matomo/admin/add-users).
