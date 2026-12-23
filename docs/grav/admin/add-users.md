---
title: Add and remove users
summary: "Add people from Users in the admin, by invitation or with one command. The command's Admin option always makes a super administrator."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/getgrav/grav-plugin-admin2/blob/2.2.38/CHANGELOG.md
    quotes:
      - 'A new user can be created without a password. Their page then shows **Send Invite**'
      - '**Invite users by email** from the Users area: pre-set their permissions and groups'
      - 'they choose their own username, name and password when they accept'
      - 'The Invitations tab in the Users section'
      - 'A user''s page has a **Send Password Reset** button (with API plugin 1.1.42)'
  - url: https://learn.getgrav.org/2/api/endpoints/users
    quotes:
      - 'Defaults to `plugins.api.invitations.expiration` (7 days).'
      - 'The invitation is created even when the email can''t be sent.'
      - 'a caller who isn''t a super admin can only grant permissions their own account holds'
      - 'Applied only when the caller is a super admin; ignored otherwise.'
      - 'Changing the password or setting state to disabled invalidates every API token already issued for the account.'
      - 'deleting your own account, or a non-super caller deleting a super admin'
      - 'Create a new user account. Requires `api.users.write`.'
      - 'Unique username, 3 to 64 characters.'
      - 'Revoke a pending invitation so its link no longer works.'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/cli/NewUserCommand.php
    quotes:
      - "$adminAccess = ['login' => true, 'super' => true];"
      - 'It can be either `a` for Admin access only, `s` for Site access only, or `b` for Admin and Site access.'
      - 'this option is not recommended because the password will be visible by users listing the processes'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/config/system.yaml
    quotes:
      - 'Only lowercase chars, digits, dashes, underscores. 3 - 16 chars'
      - 'At least one number, one uppercase and lowercase letter, and be at least 8+ chars'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/User/Traits/UserTrait.php
    quotes:
      - 'Force hash update to get rid of plaintext password.'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/README.md
    quotes:
      - 'the username is based on the name of the YAML file'
      - 'its browser sessions end on their next request'
      - 'API keys are not affected: they keep working until you revoke them'
      - 'the **Sign out everywhere** button on the user''s page'
  - url: https://learn.getgrav.org/2/admin-panel
    quotes:
      - 'so you can disable a user without hand-editing YAML'
      - 'The State field (Enabled / Disabled) is exposed in the form.'
  - url: https://github.com/getgrav/grav-plugin-api/blob/1.1.43/classes/Api/Auth/ApiKeyAuthenticator.php
    quotes:
      - 'A disabled account must not authenticate through its keys either.'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/cli/ChangeUserStateCommand.php
    quotes:
      - "->setName('toggle-user')"
      - 'The state of the account. Can be either `enabled` or `disabled`.'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/login.yaml
    quotes:
      - 'session_user_sync: false # Sync session user with changes in stored user file'
      - 'user_registration: enabled: false'
      - 'access: # Default access to set for users created during registration site: login: true'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/cli/ChangePasswordCommand.php
    quotes:
      - "->setName('change-password')"
      - 'changes the password of the specified user. (User must exist)'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/cli/SignOutCommand.php
    quotes:
      - 'User "%s" does not exist.'
order: 2
---

Adding someone in the admin takes the `api.users.write` permission.[^2] Decide first [what they may do](doc:grav/admin/roles), because a new account has only the permissions you give it.

## Add someone in the admin

Open **Users** and choose one of two ways:[^1]

- **Invite by email.** You set the permissions and groups. The person picks their own username and password. The link lasts 7 days unless you change it. If the site cannot send email, the invitation still exists and you can pass on the link yourself.[^2]
- **Create the account yourself.** Leave the password empty and use **Send Invite** on their page, so that you never handle their password. This needs version 1.1.42 or newer of the API plugin.[^1]

You can only hand out permissions your own account has. Groups can be assigned only by a super administrator.[^2]

## Add someone from the command line

```bash
bin/plugin login new-user
```

**The Admin choice always creates a super administrator.** The command asks for admin access, site access or both, and either admin choice writes `super: true`.[^3] It suits your own first account, not an editor's. For anyone else, choose site access and add permissions afterward, or use the admin.

Leave out the `-p` option. It puts the password on the command line, where other users of the server can see it.[^3]

By default the command accepts usernames of 3 to 16 lowercase letters, digits, dashes or underscores.[^4] The admin is looser and accepts most characters and up to 64 of them.[^2] A password needs 8 characters with a digit, a lowercase and an uppercase letter.[^4]

You can also write the file by hand. `user/accounts/jane.yaml` makes a user called `jane`.[^6] A plain `password:` line is replaced by a hash at the first login,[^5] so until then the password can be read in the file and in any Git commit that includes it.

## Let visitors register

Self-registration is off by default. If you turn it on in the Login plugin, new accounts get `site.login` only,[^10] which lets them see members' pages but not the admin.

## Remove someone

Disable the account before you delete it.

1. Open the user in the admin and set **State** to Disabled.[^7] This cancels the API tokens already issued[^2] and stops their API keys.[^8]
2. Use **Sign out everywhere** on the same page. Open browser sessions end at their next request.[^6] An account that no longer exists cannot be signed out by name,[^12] which is why this comes before deleting.
3. Under **Invitations**, revoke any invitation still open for them.[^2]
4. Delete the account if you do not need the record. You cannot delete your own, and only a super administrator can delete another one.[^2]
5. Remove their SSH, SFTP and Git access, and change any password they shared.

On the server, `toggle-user` changes the state[^9] and `sign-out` ends the sessions:[^6]

```bash
bin/plugin login toggle-user -u jane -s disabled
bin/plugin login sign-out -u jane
```

Do not rely on editing the account file alone. By default, someone signed in to the public site keeps their session, which does not pick up changes made to the file.[^10]

## Reset a password

Use **Send Password Reset** on the user's page, which also needs API plugin 1.1.42.[^1] If nobody can get into the admin, run `bin/plugin login change-password -u jane` on the server.[^11]
