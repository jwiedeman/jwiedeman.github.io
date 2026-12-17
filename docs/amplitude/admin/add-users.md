---
title: Add a user
summary: In Settings → Organization settings → Members & Groups, click Invite New Users, enter the email, choose projects and a role, and click Send. You need the Admin or Manager role.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/admin/account-management/manage-users
  - https://amplitude.com/docs/admin/account-management/manage-orgs-projects
  - https://amplitude.com/docs/admin/account-management/scim-provision
order: 4
---

1. Open [[fact:amplitude#members_path]].
2. Click **Invite New Users** and type one or more email addresses, pressing Enter after each.
3. Choose a team for each, then **Next**.
4. Enterprise with groups: pick the permission groups, then **Next**.
5. Choose the projects and a [role](doc:amplitude/admin/roles) in each, then **Next**.
6. Choose their default project and team spaces, then **Next**.
7. Review and click **Send**.

The person gets an email and joins. Seats are unlimited on every plan, so there is no per-user charge.

## Change a role

In Members & Groups, tick the person, click **Manage Project Access**, tick the projects and choose a role. Making someone an Admin needs an Admin.

## Let people ask instead

Under **Advanced Settings**, turn on **Allow Team Members to Request Access**. Requests then wait for an Admin's approval, which comes by email.

## If it does not work

- **You cannot invite.** Members and Viewers cannot. Ask a Manager or Admin.
- **They need a different email address.** Amplitude cannot change a user's email. Invite the new address, transfer the content, then remove the old one.
- **Many users to manage.** Enterprise can provision users from Okta and other identity providers with SCIM.

## Agencies

Invite each person with their own address, usually as Member on the projects they need, and remove them when the work ends. Shared logins hide who changed what.
