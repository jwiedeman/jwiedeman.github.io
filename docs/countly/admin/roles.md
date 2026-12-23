---
title: Roles
summary: Countly has global administrators for the whole server, admins with full rights over their apps, and users with create, read, update and delete rights per feature. Groups add rights but never remove them.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30251740108572.json
    quotes:
      - "Every user has a role, and the role is derived rather than stored."
      - "A global administrator reaches every project and every feature, including server management."
      - "An admin is anyone holding full rights over at least one project."
      - "every feature can be granted Create, Read, Update, or Delete independently"
      - "A group can only add access."
      - "Whatever either part grants, the user has."
      - "Adding people to a group that grants global admin makes them global admins."
      - "it only appears when the groups plugin is enabled on the server"
      - "The Review step of the user form lists everything a user can do and names the grant behind each part"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/26872756543260.json
    quotes:
      - "What a user can do depends on the features explicitly granted to them."
      - 'Session Analytics</td>\n<td class=\"perm-key\"><em>(core)</em></td>\n<td class=\"cap-view\">View</td>'
      - "admins have full create, view, edit, and delete access to most of the plugins"
      - "Only Global Admins can change the Custom Dashboard's visibility."
      - "needs the corresponding feature permission explicitly assigned by an admin."
      - "the entire Countly installation"
      - "(Global Admin only)"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/16102537607068.json
    quotes:
      - "All 3 types of users can send push notifications, are able to download raw data"
      - "When you use AD or Okta integrations in Countly Enterprise, user and group management is completely hidden"
      - "permission has been divided into 3 parts:"
      - "Data Redaction will cover the redaction functionality for user properties."
  - url: https://countly.com/learn/product-analytics-access
    quotes:
      - "Two or three people who run the server itself."
      - "Only the people who own setup, messaging or deletion get it."
  - url: https://countly.com/platform/data-privacy
    quotes:
      - "Single sign-on with OpenID Connect, Okta, Microsoft Entra ID, Active Directory or LDAP"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "Creating and deleting them is a global admin's job. Editing one is open to that project's admins."
  - url: https://github.com/Countly/countly-server/blob/master/plugins/plugins.default.json
    quotes:
      - '"logger","systemlogs","errorlogs"'
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226682376476.json
    quotes:
      - "Only global administrators can open it"
      - "The audit log records changes, not access."
  - url: https://github.com/Countly/countly-server/blob/master/plugins/systemlogs/frontend/public/localization/systemlogs.properties
    quotes:
      - "systemlogs.title = Audit Logs"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30394433229084.json
    quotes:
      - "Data that a transformation modifies cannot be restored"
order: 2
---

| Role | Reaches | Give it to |
|---|---|---|
| **Global administrator** | Every app, every feature and the server itself[^1] | The two or three people who run the server[^4] |
| **Admin** | Everything in the apps assigned, with full rights on most features[^2] | Whoever owns an app's setup |
| **User** | The features granted, on the apps granted, plus read access to the basic visitor, session, technology and location reports[^2] | Everyone else |

In Countly 27 you do not pick "admin" from a list. The role follows from the access: anyone with full rights over at least one project is an admin.[^1]

Rights are set per app and per feature, with create, read, update and delete granted separately.[^1] A user can read Drill on one app and edit dashboards on another. Creating and deleting apps, user management, server settings and server logs are for global administrators only.[^2][^6]

## Groups only add

A person's own rights and those of their groups add up, and a group can never take a right away.[^1] To remove access, find the grant that gives it. In Countly 27 the Review step of the user form names the source of each right.[^1]

A group can also grant global administrator, and then **everyone added to it becomes one**.[^1] Keep that option off team groups.

## Rights that deserve care

- **Data Manager** is three rights: redaction (hiding user properties), transformations, and the rest.[^3] Transformations change stored data for good,[^10] so grant them to few.
- **Push, journeys and surveys** reach your customers. Older documentation says every role can send push and download raw data,[^3] but Countly's current permission table gives users these features only when an administrator grants them.[^2]
- **Custom dashboards** can be made by users, but only a global administrator can change a dashboard's visibility.[^2]

## Single sign-on and the audit log

Paid editions support single sign-on with OpenID Connect, Okta, Microsoft Entra ID, Active Directory and LDAP.[^5] With Active Directory or Okta connected, user and group management follows the directory, and the classic interface hides its own screens for it.[^3]

Lite ships with the audit log plugin too.[^7][^9] Only global administrators can open it, and it records changes, not who viewed what.[^8]

To add someone, see [Add and remove users](doc:countly/admin/add-users).
