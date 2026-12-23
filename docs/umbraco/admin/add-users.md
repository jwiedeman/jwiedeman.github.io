---
title: Add and remove users
summary: Invite people from the Users section, or create the account and pass on a password. Someone who has logged in can be disabled but not deleted.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members/users
    quotes:
      - 'Select Create -> User. Alternatively, click Invite....'
      - 'Select which User group the new user should be added to.'
      - 'the new user will receive a system-generated password for their initial login'
      - 'Disable: Manually disable the user''s access to the backoffice.'
      - 'From a user''s profile, use the ⋯ menu (top-right) to manage their account access'
      - 'Unlock: Available only when a user''s status is Locked out'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Core/Services/UserService.cs
    quotes:
      - 'if (_inviteSender.CanSendInvites() is false)'
      - 'Check user hasn''t logged in. If they have they may have made content changes which will mean'
      - 'return UserOperationStatus.CannotDeleteUserWithLoginHistory;'
      - 'return UserOperationStatus.CannotDisableSelf;'
      - 'return UserOperationStatus.CannotDeleteSelf;'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/infrastructure-and-ops/health-check/guides/smtp
    quotes:
      - 'This health check can be fixed by providing configuration on the following path: Umbraco:CMS:Global:Smtp'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/infrastructure-and-ops/health-check/guides/fixedapplicationurl
    quotes:
      - 'Features that require an absolute URL - such as password-reset and user-invitation emails - will not work until the configuration is corrected.'
      - 'If the site is hosted on Umbraco Cloud, changing the above configuration will have no effect.'
      - 'UmbracoApplicationUrl is not set and ApplicationUrlDetection is None'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/configuration/securitysettings
    quotes:
      - 'Defines the expiry for the user invite email.'
      - 'The default value is 3 days.'
      - '"RequiredLength": 10, "RequireNonLetterOrDigit": false, "RequireDigit": false,'
      - '"MaxFailedAccessAttemptsBeforeLockout": 5'
      - 'The default lockout time for users is 30 days (43200 minutes).'
      - 'This means it''s not possible to re-enable their access to the backoffice again.'
      - 'Other characters that are valid in email addresses, such as the apostrophe ('')'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/security/password-reset
    quotes:
      - 'unless the user has specified the new password, in which case the user will automatically be unlocked'
  - url: https://docs.umbraco.com/umbraco-cloud/begin-your-cloud-journey/project-features/team-members
    quotes:
      - 'Team members are automatically added as users in the Backoffice of all environments for the project.'
      - 'When you remove a team member from a project, Umbraco Cloud disables and anonymizes the corresponding backoffice user across all environments.'
      - 'Umbraco does not allow the deletion of a backoffice user who has logged in at least once.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members/users/api-users
    quotes:
      - 'API Users hold the Client Credentials used to authorize against the Management API.'
order: 2
---

On [Umbraco Cloud](doc:umbraco/admin/access-overview), add colleagues as team members in the portal instead. That creates their backoffice accounts for you.[^7]

## Add a user

1. Open the **Users** section.
2. Click **Invite...** to send an email, or **Create → User** to make the account yourself.
3. Enter the name and email, and pick a [user group](doc:umbraco/admin/roles).
4. Click **Send invite** or **Create user**.

These are Umbraco's own steps.[^1] With **Create**, Umbraco generates a password for the first login,[^1] and you have to pass it on.

An invitation lasts three days by default.[^5] Passwords need ten characters. Digits, capitals and symbols are not required unless the project turns those rules on.[^5]

## If the invitation fails

- **No email is configured.** Umbraco refuses to invite anyone until the site can send mail.[^2] A developer sets that at `Umbraco:CMS:Global:Smtp`.[^3]
- **Umbraco does not know its own address.** The email needs a full link. If `UmbracoApplicationUrl` is empty and address detection is off, invitations and password resets stop working. On Umbraco Cloud the setting has no effect.[^4]
- **The email address has an apostrophe.** `o'brien@example.com` is rejected as an invalid username until the character is added to `AllowedUserNameCharacters`.[^5]

## Remove a user

Open the person's profile, then the **⋯** menu at the top right, and choose **Disable**.[^1] That is the normal way, because **Delete** only works for accounts that have never logged in. Umbraco refuses to delete the rest, since their ID is tied to page history.[^2] You cannot disable or delete your own account.[^2]

Leave `HideDisabledUsersInBackOffice` off. With it on, a disabled user can no longer be found or enabled again.[^5]

If the person asked for their data to be erased, disabling is not enough: the name and email stay. On Umbraco Cloud, removing the team member disables the account and replaces both with anonymous values.[^7] On your own hosting, overwrite the name and email by hand.

Then check the access that has nothing to do with the profile: the code repository, the hosting account, and any [API user](doc:umbraco/admin/access-overview) whose credentials the person knew. An API user has its own client credentials,[^8] so disabling the person does not affect it.

## Unlock an account

By default, five wrong passwords lock an account for 30 days.[^5] An administrator can end it with **⋯ → Unlock** on the profile.[^1] The person can also reset their own password by email, which unlocks the account once the new password is set.[^6]
