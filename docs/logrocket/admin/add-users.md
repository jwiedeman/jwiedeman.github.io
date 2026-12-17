---
title: Add a user
summary: An Admin invites people by email from Settings → Team Members and picks their role; pending invitations use a seat, and with Google single sign-on people join through a link instead.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/user-management
  - https://docs.logrocket.com/docs/role-based-access
  - https://docs.logrocket.com/docs/single-sign-on-section
order: 2
---

1. Open [[fact:logrocket#team_path]]. You must be an Admin, or hold a custom role with the invite permission.
2. In **Invite Team Members**, enter the email address.
3. Choose a [role](doc:logrocket/admin/roles). Developer is the default.
4. Send the invitation.

Invitations not yet accepted still use a seat. The count of purchased and used seats is at the bottom of the Team Members page and on [[fact:logrocket#plans_path]], where Admins can buy more. Guests do not use a seat.

## With Google single sign-on

If **Require SSO** is on, invitations are disabled. Send the person a link to a page inside your organization, such as `https://app.logrocket.com/ORG/PROJECT/sessions`. When they sign in with Google using your domain, they join with the default role. Signing in from LogRocket's home page does not add them.

## Change a role

On the Team Members page, use the role drop-down next to the person. A person can hold more than one custom role.
