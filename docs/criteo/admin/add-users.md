---
title: Add, change and remove users
summary: An Administrator invites people from Settings → Team with Add new user; invitations expire after 30 days, and access is removed with Revoke access on the same page.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/managing-user-roles-KBEB6VmZp2.md
    quotes:
      - "Only users with Administrator roles can add new team members."
      - "If this button is not clickable or greyed out, you may not have the correct permissions."
      - "From the top menu, go to **Account Settings** > **Team**."
      - "Open the account you'd like to remove users from. Now, select **Settings > Team**."
      - "Add the new user's professional e-mail address and assign a"
      - "To add the same user to multiple advertiser accounts simultaneously, use the **Select all advertisers** option."
      - "Click **Send invitation**."
      - "Invitations expire 30 days after issuance."
      - "The invitation email subject line is: “You have been invited to join \\[Account Name\\]”."
      - "Now, you must enable the double authentication system to secure your account."
      - "The invitation email will be sent again to the user, in case the previous one was lost."
      - "Select **Revoke access**."
      - "Select **Update role** and select the new user role."
      - "Otherwise, you’ll need to add another Administrator first."
      - "there's no need to create a new one - you can simply join other accounts using your existing credentials."
  - url: https://help.criteo.com/kb/guide/en/managing-agency-user-accounts-JusXuHCeoz.md
    quotes:
      - "If the user is not an active contact, you cannot add them to an advertiser account."
      - "navigate to **Agency Team** using the left navigation bar."
      - "Click the Add New User button in the top-right corner"
      - "Navigate to the **Agency Portfolio** section using the left navigation bar in Commerce Growth."
      - "click on the pencil icon under Actions."
      - "Only Agency admins can add users to advertiser accounts."
      - "Add/Revoke users from agency team (admin/employee)"
  - url: https://help.criteo.com/kb/guide/en/activity-logs-rOhM6gTMBn.md
    quotes:
      - "Activity Logs do not include logs on user management in Management Center."
order: 3
---

You must be an Administrator. If **Add new user** is greyed out, you probably are not.[^1]

## Add a user

1. Sign in and pick the right account if you manage several.
2. Open **[[fact:criteo#team_path]]**. Criteo's guide also calls it **Account Settings → Team**.
3. Click **Add new user**.
4. Enter the person's work email and choose a [role](doc:criteo/admin/roles). To invite the same person to every advertiser you manage, use **Select all advertisers**.
5. Click **Send invitation**.[^1]

The email comes from advertising@criteo.com with the subject "You have been invited to join" and the account name. A new user creates a profile and must turn on two-step sign-in with an emailed code. Someone who already has a Criteo login accepts with that. Invitations expire after [[fact:criteo#invite_expiry]]. Until then you can resend or revoke them from the three-dot menu beside the status.[^1]

## Change a role

On the Team page, find the person, open the three-dot menu, choose **Update role**, pick the new role and click **Update**.[^1]

## Remove a user

On the Team page, find the person, open the three-dot menu and choose **Revoke access**. The last Administrator cannot leave: add another one first.[^1]

Keep your own record of who was added and removed. Criteo's Activity Logs cover campaigns, budgets, catalog and tracking, but not user management.[^3]

## Agency staff

Agencies work in two steps, and only an Agency Administrator can do them.[^2]

1. In **Agency Team**, click **Add New User**, enter the email and choose Agency Admin or Agency Employee. Wait until the person accepts: an inactive user cannot be assigned to an advertiser.
2. In **Agency Portfolio**, find the advertiser, click the pencil icon, enter the person's email under **Add User**, choose a role and click **Save**.

An Agency Administrator can also revoke people from the agency team.[^2]
