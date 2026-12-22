---
title: Add and remove users
summary: "Users are made with a password you choose, and in the back end only the God user can change it for them later. Deactivate before you delete."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Installer/Installer.php
    quotes:
      - "$navigationSettingsId = $this->setNavigation(null, 'Settings'); $this->setNavigation( $navigationSettingsId, 'Users', 'users/index',"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Add.php
    quotes:
      - "$this->form->getField('password')->isFilled(BL::err('PasswordIsRequired'));"
      - "$this->form->getField('email')->isFilled(BL::err('EmailIsRequired'))"
      - "$this->form->getField('name')->isFilled(BL::err('NameIsRequired'));"
      - "$this->form->getField('surname')->isFilled(BL::err('SurnameIsRequired'));"
      - "$this->form->getField('nickname')->isFilled(BL::err('NicknameIsRequired'));"
      - "$this->form->getField('groups')->isFilled(BL::err('FieldIsRequired'));"
      - "// if there is only one group we can check it so the user isn't bothered with an error for not selecting one"
      - "// save the password strength"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Layout/Templates/Add.html.twig
    quotes:
      - "{{ 'lbl.Permissions'|trans|ucfirst }}"
      - "{{ 'lbl.PersonalInformation'|trans|ucfirst }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Installer/Data/locale.xml
    quotes:
      - "Enable CMS access for this account."
      - 'A user with this emailaddress was deleted. <a href="%1$s">Restore this user</a>.'
      - '<![CDATA[add user]]></translation>'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Actions/Edit.php
    quotes:
      - "if ($this->authenticatedUser->getUserId() == $this->id || $this->authenticatedUser->isGod()) { // allow to set new password"
      - "// user is now de-activated, we now remove all sessions for this user so he is logged out immediately"
      - "// disable active field for current users"
      - "&& ($this->authenticatedUser->getUserId() != $this->id && !BackendAuthentication::isAllowedAction('Add'))"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Engine/Model.php
    quotes:
      - "BackendModel::getContainer()->get('database')->update( 'users', ['active' => false, 'deleted' => true], 'id = ?', [$id] );"
      - "// restore $database->update('users', ['active' => true, 'deleted' => false], 'id = ?', (int) $id);"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Engine/Authentication.php
    quotes:
      - "FROM users_sessions AS us WHERE us.session_id = ? AND us.secret_key = ? LIMIT 1"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Console/ResetPasswordCommand.php
    quotes:
      - "->setName('forkcms:users:reset-password')"
      - "'(Optional) The users email-address'"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Authentication/Layout/Templates/Index.html.twig
    quotes:
      - "{{ 'msg.ForgotPassword'|trans }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/CHANGELOG.md
    quotes:
      - "CLI: Reset password CLI command"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Installer/Data/locale.xml
    quotes:
      - "The name you want to be published as (e.g. as the author of an article)."
      - '<![CDATA[publication name]]></translation>'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Users/Layout/Templates/Index.html.twig
    quotes:
      - "{{ macro.buttonIcon(geturl('add'), 'plus-square', 'lbl.Add'|trans|ucfirst) }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/bin/console
    quotes:
      - "getenv('SYMFONY_ENV') ?: 'dev'"
order: 2
---

## Add a user

1. Go to [[fact:fork-cms#users_path]][^1] and select **Add user**.[^4][^12]
2. On the **Profile** tab enter the email address, a password (twice), and the name, surname and publication name. All are required.[^2] The publication name is shown as the author of articles.[^11]
3. On the **Permissions** tab[^3] leave the box for CMS access ticked[^4] and choose at least one [group](doc:fork-cms/admin/roles).[^2]
4. Save.

If the site has only one group, Fork ticks it for you.[^2] On a fresh installation that is `admin`, so check before you save.

Fork does not send an invitation.[^2] Give the person the address of the back end, and tell them to choose their own password through the forgotten-password link on the login page.[^9] That way you never have to send one.

A weak password is accepted. Fork scores its strength and stores the score,[^2] but refuses nothing except an empty field or two entries that differ.

## Reset someone's password

A user can change their own password if their group may use Users → Edit. Without Users → Add, that permission opens only their own profile,[^5] so it is safe to give to editors. For anybody else, only the [God user](doc:fork-cms/admin/access-overview#the-god-user) sees the password fields. An ordinary administrator does not.[^5] The other routes are:

- The forgotten-password link on the login page,[^9] if the site can send email.
- The command line, since 5.12.0:[^8][^10]

```bash
php bin/console forkcms:users:reset-password name@example.com --env=prod
```

It asks for the new password. Without `--env=prod` the console starts in development mode.[^13] You can add it as a second argument, but then it stays in the shell history. We read this command in the source code and did not run it.

## Remove a user

Deactivate first, then delete:

1. Open the user, go to **Permissions**, untick the box for CMS access and save. Fork ends all their sessions at once.[^5]
2. Open the user again and select **Delete**.

Step 1 matters. **Delete** only marks the account as deleted and inactive.[^6] It leaves open sessions alone, and the check on each request looks only for a matching session, not at whether the account still exists.[^7] Going by the source code, someone who is signed in when you delete them stays signed in. We have not tested this on a live site.

You cannot deactivate your own account.[^5]

## Bring a user back

A deleted user stays in the database, so their email address stays taken. If you try to add it again, Fork says the user was deleted and offers a link to restore them.[^4] Restoring makes the account active again at once,[^6] with its old groups and its old password. Review both.
