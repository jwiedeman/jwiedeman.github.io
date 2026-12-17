---
title: Add a user
summary: A subscription admin opens Settings → Users and teams, clicks + Add user, enters up to 10 emails, chooses admin or custom permissions and roles per app, and clicks Invite user.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
  - https://support.pendo.io/hc/en-us/articles/360058639932-Roles-and-permissions
  - https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
  - https://support.pendo.io/hc/en-us/articles/4431930555675-Organization-settings-overview
order: 4
---

1. Open [[fact:pendo#users_path]] (top-right menu).
2. Click **+ Add user**.
3. Enter up to 10 email addresses (or `"Name" <email>`).
4. Optionally assign teams.
5. Choose **Subscription admin permissions** or **Custom user permissions**. This applies to everyone in this invite.
6. For custom users, choose subscription-level permissions, the apps, and the [roles](doc:pendo/admin/roles) in each app (different apps can get different roles).
7. Click **Invite user**.

Each person gets an email invitation. Users who have not accepted do not appear in the Users list. Internal users are unlimited even on Free.

## Change a role

Hover over the user in the Users table, click the pencil, change roles in **Permission settings**, and click **Save Changes**. To change several users at once, tick them and choose **Edit permissions**. You cannot edit your own role.

## If it does not work

- **The email never arrives.** Pendo sends from a no-reply address that filters often block; ask IT to allow it.
- **Wrong email address.** Users cannot change their own email; Pendo support must.
- **SSO and SCIM.** SAML SSO needs a verified domain, and SCIM provisioning is set up in organization settings, where your plan includes them.
