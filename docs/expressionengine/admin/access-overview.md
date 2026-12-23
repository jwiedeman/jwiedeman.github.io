---
title: How access works
summary: "Staff and public members are the same kind of account. Roles decide who can open the control panel, and a second person there means buying a Pro license."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/control-panel/access.html
    quotes:
      - "Access to the control panel is determined on a per member role level."
      - "By default, the control panel may be accessed via the admin.php file"
      - "The admin.php file may also have been renamed."
      - "By default, after 1 hour of inactivity, administrators will be logged out of the control panel"
      - "The modal triggers after 30 minutes if the control panel is in focus and idle, or 45 minutes if idle and out of focus."
      - "allow the session cookie to persist for 2 weeks"
  - url: https://docs.expressionengine.com/latest/control-panel/member-manager.html
    quotes:
      - "permissions are additive"
      - "Super Admin (#1) - has full control over the site and all system settings."
      - "Guests (#3) - reserved role for visitors that are not logged in."
      - "Pending (#4) - members who submitted the registration form, but have not been approved yet"
      - "reserved role for members that are registered, but have been banned from accessing the site"
      - "This is the default role that everyone gets registered into, unless specified differently"
      - "These roles should never be deleted."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Addons/pro/Service/Access/Access.php
    quotes:
      - "static::$requiresLicense = ($countMemberWithCPAccess > 1);"
      - "->where('permission', 'can_access_cp')"
  - url: https://docs.expressionengine.com/latest/member/mfa.html
    quotes:
      - "Members with a primary role where this option is enabled will be required to use MFA to log in"
      - "it is possible to reset multi-factor authentication using the backup code"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/members.html
    quotes:
      - "This preference enables members to setup Multi-Factor Authentication with their accounts."
      - "Settings > Member Settings"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/security-privacy.html
    quotes:
      - "the system will lock a member account if more than four invalid login attempts are made within a specified time period"
      - "Once the period expires it becomes unlocked."
      - "Settings > Security & Privacy"
  - url: https://docs.expressionengine.com/latest/msm/overview.html
    quotes:
      - "Member Role permissions are Site specific"
      - "Member database"
  - url: https://docs.expressionengine.com/latest/troubleshooting/control-panel.html
    quotes:
      - "The first thing to try is the “Forgot Password?” link"
      - "ask another Super Admin on your site to log in and reset your password for you"
      - "Find your member record in the exp_members table."
  - url: https://docs.expressionengine.com/latest/control-panel/system-logs.html
    quotes:
      - "The system tracks all logins, logouts, and various other actions."
      - "Developer > Logs > Control Panel"
  - url: https://docs.expressionengine.com/latest/installation/best-practices.html
    quotes:
      - "it is recommended that you rename admin.php to something less obvious as well"
order: 1
---

Editors, developers and public members are all **members** in ExpressionEngine. A member's roles decide what they can do, including whether they can open the control panel at all.[^1] Permissions add up: someone with several roles gets everything that any of them allows.[^2]

## Built-in roles

| Role | Meaning |
|---|---|
| Super Admin | Full control of the site and all settings |
| Members | Ordinary registered members, and the default for new ones |
| Pending | Registered but not yet approved |
| Banned | Registered but shut out |
| Guests | Visitors who are not logged in. Do not assign people to it |

Never delete these five.[^2] For staff, [create your own roles](doc:expressionengine/admin/roles).

## The second user needs a license

ExpressionEngine counts the members whose roles allow control panel access. With more than one, it expects a Pro license.[^3] That count includes old accounts of former staff. [Prices are on the overview page](doc:expressionengine#what-it-costs). Sharing one login to avoid the fee leaves you with a log that cannot tell people apart.

## Where to sign in

The control panel is at `admin.php` in the site's root by default.[^1] The vendor advises renaming that file, so ask for the address if it does not open.[^10]

By default you are signed out after an hour without activity. If the page stays open and idle, a window asks for the password after 30 minutes, or 45 if the tab is in the background. "Remember me" keeps you signed in for two weeks, and appears only when the control panel uses cookies alone.[^1]

## Protect sign-in

- **Multi-factor authentication** is switched on under **Settings → Member Settings**.[^5] You can then require it for a role. The rule applies only to people who have that role as their *primary* role.[^4]
- **Password lockout**, under **Settings → Security & Privacy**, blocks an account after more than four wrong passwords within the interval you set. It opens again when the interval ends, so it slows guessing but does not keep anyone out for good.[^6]

A person who loses the authenticator app can reset it with the backup code saved during setup.[^4]

## Several sites in one installation

With the Multiple Site Manager, all sites share one list of members, while the permissions of each role are set per site.[^7] Someone can be an editor on one site and have no access to the next. Check the role on every site.

## When nobody can get in

Try the "Forgot Password?" link, then ask another Super Admin to reset the password. If neither works, someone with database access has to change the email address in the `exp_members` table to one you own, and you use the link again.[^8] Keep two Super Admins to avoid this.

## See what people did

**Developer → Logs → Control Panel** lists logins, logouts and other actions.[^9]

Access to the server and the database is separate from all of this. Removing a member does not touch either, nor the store account that holds the license.
