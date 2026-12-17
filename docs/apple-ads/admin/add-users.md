---
title: Add, change and remove users
summary: An Account Admin invites people from Account Settings → User Management by name and email, giving a role on the whole account or on chosen campaign groups; the same screen removes them.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.apple.com/app-store/help/get-started/0011-invite-users-to-your-account
  - https://developer.apple.com/documentation/apple_ads/implementing-oauth-for-the-apple-search-ads-api
order: 3
---

## Invite

1. Open [[fact:apple-ads#user_path]].
2. Click **Invite User**.
3. Enter the person's name and email address.
4. Give a [role](doc:apple-ads/admin/roles) on the whole account, or on one or more campaign groups.
5. Send the invitation.

The person must accept by signing in with the same email address the invitation went to. Until then they show as pending in the list. API users receive a code by email to activate the account.

## Change a role

Open the person from the User Management list and edit their role or campaign groups.

## Remove

You must be an Account Admin.

1. Open [[fact:apple-ads#user_path]].
2. Click the person's name or Apple Account.
3. Click **Remove User**, then **Remove User** again to confirm.

To remove several people or cancel pending invitations, tick them in the list and choose **Actions → Remove User**.

Removing an API user revokes their credentials, and Apple says API access for users associated with them is revoked too. Afterwards, check the third-party providers listed in [[fact:apple-ads#api_path]] and reconnect any tool you still need under another admin.
