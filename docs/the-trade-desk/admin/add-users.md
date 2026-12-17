---
title: Add, change and disable users
summary: A User Manager (View/Edit) adds users in the User Management Platform from Manage Users → Add User, limited to approved email domains, and removes access by disabling the user.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
order: 3
---

You need the **User Manager (View/Edit)** role and must belong to an organization enrolled in the User Management Platform (UMP). Open it from OpenTTD: sign in, then **App Management → User Management**.

## Add a user

1. On the **Manage Users** tab, click **Add User** at the top right.
2. Fill in the form. Give the person [roles](doc:the-trade-desk/admin/roles) and one or more access groups.
3. Optionally record a ticket number in **Ticket Reference** for your audit trail.
4. Click **Submit**.

Only email addresses on your organization's approved domains can be added. To add another domain, such as a new agency's, ask your technical account manager. If your company signs in through its own identity provider, check it against the user's login email.

## Change a user

Click the user's name, then **Edit** on the section to change: system settings such as password and multi-factor authentication, groups, or roles. To change many users, tick them and use **Add Groups**, **Remove Groups**, **Add Roles** or **Remove Roles** in the banner.

## Remove a user

Click the user, then **Disable User** at the top right. There is no delete in the published guide; a disabled user keeps their record and loses access. Several users can be disabled together from the banner.

Disabling an access group removes access for everyone in it.

## Audit

The **Report Creation** tab produces a user details report and a user change log covering the last 90 days. Export users to CSV for sorting beyond name, email and last active. Run the report before and after an agency change.

API accounts are not listed in the UMP. Revoke those through your account manager.
