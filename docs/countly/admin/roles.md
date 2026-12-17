---
title: Roles
summary: Countly has Global Admins for the whole server, App Admins with full access to their apps, and Users with per-feature create, read, update and delete rights; groups add rights but never remove them.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/26872756543260-Countly-Feature-Permissions
  - https://support.countly.com/hc/en-us/articles/16102537607068-User-Management
  - https://countly.com/learn/product-analytics-access
  - https://countly.com/platform/data-privacy
order: 2
---

| Role | Scope | Give it to |
|---|---|---|
| **Global Admin** | Everything on the server: global settings, all apps, all users | Two or three people who run the server |
| **App Admin** | Full create, read, update and delete on almost every feature of the apps assigned | Whoever owns an app's setup |
| **User** | Only the features granted, on the apps granted, with any mix of create, read, update and delete | Everyone else |

Rights are granted per app and per feature. A user can, for example, read Drill on one app and create dashboards on another. **Groups** grant the same set to a team; a person's own rights and their groups' rights add up, and a group can never take a right away. To remove access, remove the grant that gives it.

Data Manager rights are split three ways: redaction (hiding sensitive user properties), transformations, and the rest.

## Things to know

- Countly's user management page says all three roles can send push notifications, download raw data and read data through the API. Treat even a User as able to export data from the apps they can see.
- Only Global Admins can create users.
- With Active Directory, LDAP or Okta connected (Enterprise), user and group management in Countly is hidden and handled by the directory.
- Single sign-on also supports OpenID Connect and Microsoft Entra ID, per Countly's privacy page.
- Changes to access are written to the audit log on paid editions.

To add someone, see [Add and remove users](doc:countly/admin/add-users).
