---
title: Add and remove users
summary: A Global Admin opens Management, User Management, clicks Create User, sets a role and per-app permissions or a group; access is reviewed and removed from the same screen.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/16102537607068-User-Management
  - https://countly.com/learn/product-analytics-access
order: 3
---

Only a **Global Admin** can add people.

1. Make sure **Restrict Access** is on, under **Management → Feature Management**.
2. Open [[fact:countly#users_path]] and click **+ Create User**.
3. Enter the person's details and credentials.
4. Under **Role**, tick Global Administrator only if they will run the server. Otherwise choose the apps and the features they get, with create, read, update and delete for each. Use **+ Add Additional User Permission Set** for different rights on other apps.
5. Optionally add them to a group, then click **Create User**.

Seats are free, so there is no reason to share logins.

## Groups

Under the **Groups** tab, **+ Create Group** sets the apps and feature rights once for a team. Add people to it when you create or edit them. One group per team keeps access in one place.

## Change or review access

Click the person in the Users table to edit their role, rights and groups. The review lists each permission with the grant behind it, so you can tell whether to edit their own rights or take them out of a group. A project's details card lists its global admins, admins and users.

## Remove someone

Open the person's menu in the Users table. The menu's actions depend on your role; Global Admins can also clear failed logins for a locked-out user. Countly's page does not name the delete action, so we have not given it here.

When people move teams, remove the old grants as well as adding new ones; Countly's own guidance is to review access on every move and every quarter.

With Active Directory, LDAP or Okta connected, add and remove people in the directory instead.
