---
title: Add a user
summary: An Admin invites people by email from Settings → Team Members and picks their role; pending invitations use a seat, and with Google single sign-on people join through a link instead.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/user-management
    quotes:
      - 'User seats are managed on the "Team Members" page in Settings. Only Admins can add, remove, or invite new team members.'
      - 'Admins can invite new users via their email address in the "Invite Team Members" section.'
      - 'This is the default role'
      - 'Invited users who are still pending (ie have not accepted their invite yet) will be counted as a used seat.'
      - 'at the bottom of the Team Members page. This number will also appear on the Plans page in Settings.'
      - 'Admins can purchase additional seats on the Plans page.'
      - 'Guest users do not affect the user limit. *Only available on the Professional tier'
  - url: https://docs.logrocket.com/docs/role-based-access
    quotes:
      - 'Users with this permission can create, edit and revoke invites to new members for the roles specified.'
      - 'Each team member can be assigned multiple roles in the dropdown next to their name.'
      - 'all Guests must still be invited and listed within your application for security purposes'
      - 'You can choose any custom or built-in role to serve as the default role for any new users joining your organization.'
  - url: https://docs.logrocket.com/docs/single-sign-on-section
    quotes:
      - 'navigate to the Team Members page in LogRocket. Then, enter your organization''s domain.'
      - 'toggle on "Require SSO". This will remove your ability to "invite" new users.'
      - 'a user must first navigate to a page in your organization. For example, https://app.logrocket.com/<your_org>/<your_project>/sessions'
      - 'anyone who signs in with Google with a verified email under that domain will have access to the organization'
      - 'If a user signs into LogRocket on the main home page, they will not automatically be added to your organization.'
order: 2
---

1. Open [[fact:logrocket#team_path]] as an Admin.[^1] On plans with custom roles, someone whose role has the **Invite Users** permission can also invite, for the roles that permission names.[^2]
2. In **Invite Team Members**, enter the email address.[^1]
3. Choose a [role](doc:logrocket/admin/roles). Developer is the default[^1] unless your organization has set another.[^2]
4. Send the invitation.

An invitation that has not been accepted still uses a seat. The number of seats is shown at the bottom of the Team Members page and on [[fact:logrocket#plans_path]], where Admins can buy more.[^1] Guests, a Professional-plan role, do not use a seat[^1] but still have to be invited.[^2]

## With Google single sign-on

This is set up on the Team Members page: enter your domain, then turn on **Require SSO**, which removes the option to invite people. Send the person a link to a page inside your organization instead, such as `https://app.logrocket.com/ORG/PROJECT/sessions`. They join when they sign in with a verified Google account on your domain. Signing in from LogRocket's home page does not add them.[^3]

Since nobody picks a role for people who join this way, check the default role before you share the link.

## Change a role

On the Team Members page, use the drop-down next to the person's name. One person can hold several roles.[^2]
