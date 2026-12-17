---
title: Add a user
summary: In Administration → System → Users, click Invite a new user, enter a username and email, pick the website and role, and send the invite; the person has 7 days to accept. Change roles on the same screen.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/general/manage-users
  - https://matomo.org/faq/cloud/how-to-invite-team-members-to-matomo-cloud/
  - https://matomo.org/faq/general/faq_69/
  - https://matomo.org/faq/troubleshooting/troubleshoot-matomo-account-access-and-user-permissions/
  - https://matomo.org/pricing/
order: 3
---

You need to be a Super User, or an Admin of the website you are giving access to.

1. Open [[fact:matomo#users_path]].
2. Click **Invite a new user**.
3. Enter a username and email address. Each user needs a unique email. If your Super User has restricted accounts to allowed email domains, the address must match one.
4. Choose the website and the [role](doc:matomo/admin/roles). Add Tag Manager capabilities if the person will publish tags.
5. Click **Invite user**, and confirm with your own password when asked.

The person receives an email, sets a password and accepts. The invitation lasts [[fact:matomo#invite_expiry]] by default; on On-Premise the `default_invite_user_token_expiry_days` setting changes that. If it expires, click the envelope icon in the user list to resend it, or open the user and choose **Copy invite link** to send it yourself. A declined invitation deletes the pending user.

The free On-Premise edition has no user limit. Cloud plans and On-Premise plugin bundles include a set number of users; see [plans](doc:matomo/admin/plans).

## The user already exists

An Admin only sees users who already have access to one of their own sites, so an invitation can fail with "user already exists". Click **Add existing user**, enter the username or email, and click **Add**. The person gets View on the currently selected website; raise it from there.

## Change a role

1. In [[fact:matomo#users_path]], click the edit icon next to the user and open **Permissions**.
2. Filter the list of websites if there are many, then change the role in the row, or tick several sites and use **Bulk actions**.

To see everyone on one site instead, choose the website in the header of the user table and filter by role. An Admin can change roles only on their own sites, and cannot change another user's email or password.

## Make someone a Super User

A Super User can open a user, go to **Superuser access**, and tick **Has Superuser access** after reading the warning. Use this to hand over an instance before someone leaves. If nobody has Super User access any more, On-Premise owners can reset it in the database by following Matomo's recovery FAQ; on Cloud, contact Matomo support from an address at your company's domain.

## Agencies

Give each agency person their own login with Write or Admin on only the client's sites. Shared logins hide who changed what, and the activity log (a paid plugin on On-Premise) can only attribute changes to an account.
