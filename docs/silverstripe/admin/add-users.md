---
title: Add and remove users
summary: Add a person in the Security section and put them in a group. To take access away, delete them there, because removing them from one group is not enough.
status: proven
checked: 2026-12-22
sources:
  - url: https://userhelp.silverstripe.org/en/6/managing_your_website/changing_and_managing_users/
    quotes:
      - 'Navigate to the tab Users and click the button Add Member.'
      - 'By default, an email address can only be used once in the system.'
      - 'If you delete a user from a group, they are only removed from that group, not from the system.'
      - 'To delete a user click the button Delete which is shown as a trash icon'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Member.php
    quotes:
      - 'if (Permission::check(''EDIT_PERMISSIONS'')) {'
      - '// Members are not allowed to remove themselves,'
      - '// Don''t not allow for an non-Admin to delete an Admin'
      - 'Requires password change on next log in'
      - '$auto_login_token_lifetime = 172800;'
  - url: https://docs.silverstripe.org/en/6/developer_guides/security/sudo_mode/
    quotes:
      - 'Any actions that modify data, e.g. POSTing an edit form submission, will require the user to enter their password.'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/SudoMode/SudoModeService.php
    quotes:
      - '$lifetime_minutes = 45;'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.0.0/
    quotes:
      - 'This constraint determines if a password is strong enough based on its entropy, rather than on arbitrary rules about what characters it contains.'
  - url: https://github.com/silverstripe/silverstripe-admin/blob/3.3.2/code/SecurityAdmin.php
    quotes:
      - '// Limit import to admin since the import logic can affect assigned permissions'
  - url: https://userhelp.silverstripe.org/en/6/managing_your_website/session_manager/
    quotes:
      - 'A member can only view login sessions for their own profile.'
      - 'Administrators can also revoke all active sessions for all users by triggering the dev/tasks/InvalidateAllSessions task'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/MemberCsvBulkLoader.php
    quotes:
      - '$group = new Group(); $group->Code = $groupCode;'
      - 'Group::get()->filter(''Code'', $groupCode)->first();'
  - url: https://docs.silverstripe.org/en/6/developer_guides/cookies_and_sessions/managing_sessions/
    quotes:
      - 'or running sake tasks:InvalidateAllSessions via the CLI'
      - 'Not even an administrator can see other users'' sessions.'
order: 2
---

You need access to the **Security** section. To put people in groups from their own record you also need "Manage permissions for groups", or the **Groups** field does not appear.[^2]

## Add a person

1. Go to **Security > Users** and click **Add Member**.[^1]
2. Enter their name, email and a temporary password. They log in with the email, and each address can be used once.[^1]
3. Choose a group under **Groups**. Without one, the account can log in but has nothing to open.
4. Tick "Requires password change on next log in".[^2]
5. Save.

The CMS may ask for your own password first. It does this before a change to users or groups[^3] and remembers the answer for 45 minutes.[^4]

Version 6 judges a password by how hard it is to guess, not by rules such as "one capital letter".[^5] A long phrase can pass where a short password with symbols fails. To avoid sending a password at all, have the person use the lost password link on the login page. The link they are emailed works for two days.[^2]

## Add many people from a file

Only administrators can import a CSV file.[^6] It matches groups by their code, such as `content-authors`, and creates any it cannot find.[^8] A typing mistake in the **Groups** column gives you a new group with no permissions instead of an error, so check **Security > Groups** afterward.

## Remove a person

1. Go to **Security > Users**, not to a group. Deleting someone inside a group only takes them out of that group.[^1]
2. Open the person and click the trash icon.[^1]

You cannot delete yourself, and only an administrator can delete an administrator.[^2] To keep the record but end the access, remove the person from every group.

Then deal with access that is not in the user list:

- the [login in the .env file](doc:silverstripe/admin/access-overview#the-login-that-lives-in-env), if they had seen it
- hosting, the code repository and Composer accounts
- analytics and tag tools, which have their own user lists

## Log someone out everywhere

By default you cannot see or end another person's sessions, even as an administrator.[^9] Each person sees only their own, on their profile page.[^7] If an account was taken over, an administrator can end all sessions for everyone, by running the `InvalidateAllSessions` task.[^7] The command is:[^9]

```bash
vendor/bin/sake tasks:InvalidateAllSessions
```

Everyone has to log in again, including you. Change the password of the affected account first.
