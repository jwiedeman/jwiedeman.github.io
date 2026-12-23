---
title: Add, change and disable users
summary: A User Manager (View/Edit) adds people in the User Management Platform with Manage Users → Add User. Only approved email domains work, and users can be disabled but never deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
    quotes:
      - 'You belong to an enrolled organization.'
      - 'You are assigned to at least one access group.'
      - 'In the OpenTTD homepage, select App Management, then select User Management.'
      - 'you can access the UMP through the Desk UI toolbar'
      - 'Add and update user details, roles, and access groups. Can also make bulk edits.'
      - 'In the Manage Users tab, at the top-right, click Add User.'
      - 'use the Ticket Reference field to record the ticket number'
      - 'Adding users is restricted by email domain. To add a new email domain, contact your Technical Account Manager.'
      - 'validate it with the user''s login email address'
      - 'The activation email expires in seven days.'
      - 'Click the Edit button for the section you want to update.'
      - 'Disable Users Enable Users Add Groups Remove Groups Add Roles Remove Roles'
      - 'At the top-right, click Disable User.'
      - 'No. You can only disable users and access groups, not delete them.'
      - 'disable the access group and revoke access for all users in that group'
      - 'User Change Log (last 90 days)'
      - 'it does not display the following: API-related accounts'
      - 'the Edit and Disable User buttons are not clickable'
      - 'that means you have shared access only for this user'
      - 'export your users to a CSV file'
order: 3
---

You need the **User Manager (View/Edit)** [role](doc:the-trade-desk/admin/roles) and a place in at least one access group, and your organization must be enrolled in the User Management Platform (UMP).[^1] To open it, sign in to OpenTTD and select **App Management → User Management**, or use the toolbar in the platform itself.[^1]

## Add a user

1. On the **Manage Users** tab, click **Add User** at the top right.[^1]
2. Fill in the form, including roles and access groups. **Ticket Reference** is optional and useful for audits.[^1]
3. Click **Submit**.

Only approved email domains are accepted. To add a domain, such as a new agency's, ask your technical account manager.[^1] Do this before the agency's first day. If the person signs in through an identity provider, check that it matches their login email.[^1]

New API logins are activated from a welcome email that expires after seven days.[^1]

## Change a user

Click the name, then **Edit** next to the section you want to change. To change several people, tick them and use **Add Groups**, **Remove Groups**, **Add Roles** or **Remove Roles** in the blue banner.[^1]

If **Edit** and **Disable User** are grayed out, you only have shared access to that person.[^1] Their own organization has to make the change.

## Remove a user

Click the name, then **Disable User** at the top right. Users and access groups cannot be deleted, only disabled.[^1]

Disabling an access group removes that access for everyone in it.[^1] Check the group's **Users** tab first.

**API accounts do not appear in the UMP.**[^1] If the person who left had API credentials, ask your account manager to revoke them, and change any shared keys used by scripts.

## Audit

On the **Report Creation** tab, run **User Details** for a list of people, or **User Change Log** for changes. The change log goes back 90 days,[^1] so export it regularly if you must keep a longer record.
