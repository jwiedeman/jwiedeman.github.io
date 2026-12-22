---
title: Add, change and remove users
summary: An Account Admin invites people from Account Settings → User Management by name and email, with a role on the whole account or on chosen campaign groups; the same screen removes them.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.apple.com/app-store/help/get-started/0011-invite-users-to-your-account
    quotes:
      - 'Click your name in the upper-right corner to access your Account Settings.'
      - 'Navigate to the User Management tab.'
      - 'Click Invite User.'
      - 'Specify the access by granting the user a role to the whole account or on one or more campaign groups.'
      - "they'll have to sign in with the same email address that the invite was sent to"
      - 'even if their acceptance is pending'
      - 'you must be the Apple Ads Account Admin to cancel invitations or remove users from your account'
      - 'In the confirmation window, click Remove User again.'
      - 'From the Actions menu, choose Remove User.'
      - 'manage all campaigns, users, and settings in a campaign group'
  - url: https://developer.apple.com/tutorials/data/documentation/apple-ads-platform-api/implementing-oauth-for-the-apple-ads-platform-api.json
    quotes:
      - 'The invited user receives an email with a secure code.'
  - url: https://ads.apple.com/app-store/help/campaigns/0022-use-the-apple-ads-platform-api
    quotes:
      - 'Edit or invite a new user and assign them one of the following roles'
      - "if a user's role changes from an API user to a non-API user, their API access will be revoked"
      - 'API access for users associated with the deleted user will also be revoked'
      - 'To review third-party API access, go to the API tab within Account Settings.'
order: 3
---

Account Admins manage users for the whole account. A Campaign Group Manager can manage users inside their own group.[^1]

## Invite

These are Apple's steps:[^1]

1. Open [[fact:apple-ads#user_path]].
2. Click **Invite User**.
3. Enter the person's name and email address.
4. Give a [role](doc:apple-ads/admin/roles) on the whole account, or on one or more campaign groups.
5. Send the invitation.

The person must accept by signing in with the email address the invitation went to. Until then they show as pending in the list.[^1] API users get a code by email to activate their access.[^2]

## Change a role

Edit the person from the User Management tab. Moving someone from an API role to a non-API role revokes their API access, which stops any script that uses their credentials.[^3]

## Remove

You must be an Account Admin.[^1]

1. Open [[fact:apple-ads#user_path]].
2. Click the person's name or Apple Account.
3. Click **Remove User**, then **Remove User** again to confirm.

To remove several people or cancel pending invitations, tick them in the list and choose **Actions → Remove User**.[^1]

Apple says removing a user also revokes API access for "users associated with the deleted user", without explaining what associated means.[^3] Afterwards, check the third-party providers listed in [[fact:apple-ads#api_path]], and reconnect any tool you still need under another admin.
