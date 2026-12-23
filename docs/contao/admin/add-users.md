---
title: Add and remove users
summary: 'Create back-end accounts under Accounts → Users or on the command line, enforce two-factor authentication, and deactivate accounts before deleting them.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/modules.xlf
    quotes:
      - 'Manage user accounts (back end)'
      - 'Restore deleted records'
      - 'Manage user groups (back end)'
  - url: https://docs.contao.org/5.x/manual/en/user-management/users/
    quotes:
      - 'The user name and email address must be unique'
      - 'Here you can force the user to change their password at the next login.'
      - 'The assignment to a group is then no longer necessary.'
      - 'selects "Security" from the dropdown menu'
      - 'enforce_backend: true'
      - 'A deactivated user can no longer log on to the back end.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Security/Voter/DataContainer/UserAccessVoter.php
    quotes:
      - 'Regular users are not allowed to create admins or update admin fields'
      - 'Regular users cannot update or delete admin users'
      - 'are never allowed to delete or disable themselves'
  - url: https://docs.contao.org/5.x/manual/en/cli/user/
    quotes:
      - 'If the command is executed without options, the user is interactively prompted for all details.'
      - 'Prompt users to change their password when they first log in to the backend'
      - 'the password is then saved in plain text in the bash history'
      - 'Change of a user password (requires a username as an argument).'
      - 'Lists existing Contao users'
  - url: https://github.com/contao/contao/security/advisories/GHSA-488c-h59c-mrf9
    quotes:
      - 'could still perform one additional authenticated request before their session was invalidated'
      - '5.3.56 5.7.19 6.0.9'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_article.php
    quotes:
      - '''foreignKey'' => ''tl_user.name'''
  - url: https://github.com/contao/contao/blob/6.0/news-bundle/contao/dca/tl_news.php
    quotes:
      - '''foreignKey'' => ''tl_user.name'''
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/config/default.php
    quotes:
      - '$GLOBALS[''TL_CONFIG''][''undoPeriod''] = 2592000;'
  - url: https://docs.contao.org/5.x/manual/en/installation/contao-manager/
    quotes:
      - 'This account is independent from the following Contao installation.'
  - url: https://docs.contao.org/5.x/manual/en/user-management/members/
    quotes:
      - 'Allow login: Here you activate the front end login.'
      - 'the member should belong to at least one member group'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_user.xlf
    quotes:
      - 'If you want to prevent the account from being active after a certain date/time, you can enter it here.'
order: 2
---

Back-end accounts are under **Accounts → Users**.[^1] Create the group first, because a user without a group or individual rights can do nothing.

## Add a user

1. Open **Accounts → Users** and create a new user.
2. Enter username, name and email address. The username and the email address must each be unique.[^2]
3. Set a password and select **Password change required**, so that only the user knows the final one.[^2]
4. Select the [user groups](doc:contao/admin/roles). Skip them only for an administrator, who needs none.[^2]
5. For a contractor, fill in **Deactivate on** with the date and time at which the account should stop working.[^11]

Then pass on the back-end address and the password yourself.

A non-administrator with access to the module can manage ordinary users, but can neither create administrators nor change or delete them. Nobody can deactivate or delete their own account, administrators included.[^3]

## Use the command line

```bash
php vendor/bin/contao-console contao:user:create
php vendor/bin/contao-console contao:user:list
php vendor/bin/contao-console contao:user:password jsmith
```

The manual lists these three user commands[^4] and none to disable, delete or import users. `contao:user:create` asks for everything you leave out, and `--change-password` makes the user choose a new password at first sign-in.[^4] Do not pass `--password` on a server, because it stays readable in the shell history.[^4]

`contao:user:password` is also the way back in when the only administrator has forgotten the password.[^4]

## Require two-factor authentication

Users switch it on for themselves under **Security** in the menu behind their name. To require it for the whole back end, add this to `config/config.yaml`:[^2]

```yaml
contao:
    security:
        two_factor:
            enforce_backend: true
```

The setting takes effect after you [rebuild the application cache](doc:contao/troubleshoot/common-problems#a-change-does-not-appear).

## Remove a user

Deactivate the account first. A deactivated user can no longer sign in,[^2] and everything that refers to the account keeps working. Before Contao 5.3.56, 5.7.19 and 6.0.9, someone whose account ran out by date could still make one more request in an open session.[^5]

Before you delete the account, change the author on that person's articles. The author field points to the user record,[^6] so deleting the user leaves it pointing at nothing. News items have an author field too.[^7] An administrator can undo a deletion under **System → Restore**.[^1] By default Contao keeps deleted records for 30 days (2,592,000 seconds).[^8]

Then check the accounts that Contao's user list does not show: the [Contao Manager](doc:contao/admin/access-overview), which has its own,[^9] and any member account the person used on the website.

## Add a member

Members sign in to the website, not to the back end. Create them under **Accounts → Members**, select **Allow login** and assign at least one member group.[^10]
