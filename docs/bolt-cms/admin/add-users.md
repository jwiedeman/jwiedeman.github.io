---
title: Add and remove users
summary: Add people under Configuration → Users & Permissions or with bin/console bolt:add-user. How to reset a password, and why disabling is safer than deleting.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://github.com/bolt/core/blob/6.1.10/src/Menu/BackendMenuBuilder.php
    quotes:
      - "if ($this->authorizationChecker->isGranted('user:list')) { $menu->getChild('Configuration')->addChild('Users &amp; Permissions', ["
  - url: https://github.com/bolt/core/blob/6.1.10/translations/messages.en.xlf
    quotes:
      - "<source>action.add_user</source> <target>Add User</target>"
      - "<source>login.forgotpassword</source> <target>Forgot Password</target>"
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/permissions.yaml
    quotes:
      - "user:add: [ ROLE_ADMIN ]"
      - "user:delete: [ ROLE_ADMIN ]"
      - "user:edit: [ ROLE_ADMIN ]"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/User.php
    quotes:
      - "#[Assert\\Length(min: 2, max: 50, groups: ['add_user'])]"
      - "#[Assert\\Regex(pattern: '/^[a-z0-9_]+$/', message: 'user.username_invalid_characters', groups: ['add_user'])]"
      - "#[Assert\\Length(min: 6, minMessage: 'user.not_valid_password', groups: ['add_user', 'edit_user'])]"
      - "#[ORM\\Column(type: Types::STRING, length: 191, unique: true)]"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Form/UserType.php
    quotes:
      - "Always disable this field if it is not required aka not on add user page"
      - "'suggested_password' => $options['suggested_password'],"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Repository/UserRepository.php
    quotes:
      - "if (filter_var($username, FILTER_VALIDATE_EMAIL)) {"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/AddUserCommand.php
    quotes:
      - "$ php bin/console bolt:add-user username password email@example.com DisplayName"
      - "If set, the user is created as an administrator (shortcut for `--roles=ROLE_ADMIN`)"
      - "if ($input->getArgument('username') !== null && $input->getArgument('password') !== null && $input->getArgument('email') !== null && $input->getArgument('display-name') !== null) { return; }"
      - "addOption('roles', null, InputOption::VALUE_IS_ARRAY"
      - "$errors = $this->validator->validate($user);"
  - url: https://github.com/bolt/project/blob/HEAD/config/packages/security.yaml
    quotes:
      - "ROLE_USER is assigned to Bolt Entity Users if no roles have been set"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Backend/UserEditController.php
    quotes:
      - "foreach ($contentArray as $content) { $content->setAuthor(null);"
      - "foreach ($mediaArray as $media) { $media->setAuthor(null);"
  - url: https://github.com/bolt/core/blob/6.1.10/templates/users/listing.html.twig
    quotes:
      - "{% if user.id != iteratedUser.id %}"
      - "{{ __('action.disable') }}"
      - "{{ __('action.delete') }}"
      - "{{ __('title.options') }}"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Security/UserChecker.php
    quotes:
      - "if ($user->getStatus() !== UserStatus::ENABLED) { throw new DisabledUserLoginAttemptException(); }"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/DeleteUserCommand.php
    quotes:
      - "$this->entityManager->remove($user); $this->entityManager->flush();"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/ResetPasswordCommand.php
    quotes:
      - "name: 'bolt:reset-password'"
      - "new Question('Password (input is hidden)', Str::generatePassword())"
      - "$this->userRepository->findOneBy(['username' => $username]);"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Controller/Backend/ResetPasswordController.php
    quotes:
      - "Do not reveal whether a user account was found or not."
  - url: https://github.com/bolt/project/blob/HEAD/.env
    quotes:
      - "MAILER_DSN=smtp://localhost"
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/config.yaml
    quotes:
      - 'mail_from: "do-not-reply@example.org"'
  - url: https://github.com/symfony/console/blob/6.4/Helper/SymfonyQuestionHelper.php
    quotes:
      - "$text = \\sprintf(' <info>%s</info> [<comment>%s</comment>]:', $text, OutputFormatter::escape($default));"
  - url: https://symfony.com/doc/6.4/security.html
    quotes:
      - "If any of these are different, your user will be logged out."
      - "AbstractToken class compares the return values of the getPassword(),"
order: 2
---

## Add someone in the admin

You need `ROLE_ADMIN` or higher.[^3]

1. Open **Configuration → Users & Permissions**.[^1]
2. Click **Add User**.[^2]
3. Fill in the user name, display name, password and email address. Bolt suggests a password.[^5]
4. Choose [a role](doc:bolt-cms/admin/roles). `ROLE_EDITOR` fits most writers.
5. Save, and send the password yourself over a safe channel.

A user name takes 2 to 50 characters: lowercase letters, digits and underscores. The password needs at least 6 characters.[^4] That is a low bar, so agree on a stricter rule of your own. The email address must not be in use by another account.[^4] People can log in with either the user name or the email address.[^6]

Choose the user name with care. It cannot be changed in the form later.[^5]

## Add someone from the command line

This is also the way back in when no administrator is left:

```bash
bin/console bolt:add-user --admin
```

It asks for each value. `--admin` is short for `--roles=ROLE_ADMIN`.[^7] For an editor, use `--roles=ROLE_EDITOR`.

You can give all four values at once, in the order user name, password, email, display name.[^7] Two warnings: the password ends up in the shell history, and Bolt then asks nothing at all, so a forgotten role goes unnoticed. The account gets only `ROLE_USER`,[^8] which cannot edit content.

The command also skips the length and character rules above. They belong to the form's validation group `add_user`,[^4] and the command validates without naming a group.[^7] We read this in the source and did not test it, so choose a proper password yourself.

## Disable or delete someone

Both are under **Options** next to the name in the list. You cannot do either to your own account.[^10]

**Disable** stops the person from logging in[^11] and keeps their name on their work. It is the better choice for someone who has left. The status is checked at login, so also set a new password for the account: Symfony ends open sessions when the stored password changes.[^18]

**Delete** cannot be undone. Their content and media stay, but the author is emptied,[^9] so pages that print an author name lose it. Any rule that gives owners extra rights stops working for those items too.

Use the admin for this rather than `bin/console bolt:delete-user`. The command removes the account without first detaching the content,[^12] so expect a database error if the person wrote anything. We read this in the source and did not test it.

## Reset a password

The login page has a **Forgot Password** link.[^2] It depends on email, and a new project is not ready to send any: the mail server is `localhost`[^15] and the sender is `do-not-reply@example.org`.[^16] Set `MAILER_DSN` in the environment and `reset_password_settings` in `config/bolt/config.yaml`.

If the mail does not come, check the address first. For safety, Bolt shows the same confirmation page whether or not the account exists.[^14]

On the server, no mail is needed:

```bash
bin/console bolt:reset-password someone
```

Give the user name, not the email address. The command asks for the new password.[^13] Type one, or press Enter to accept the random one that the prompt shows in brackets.[^17]
