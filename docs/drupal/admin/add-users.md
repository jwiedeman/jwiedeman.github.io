---
title: Add and remove users
summary: "Create an account and give it a role, control who can register, and choose what happens to a leaver's content."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.action.yml
    quotes:
      - 'title: ''Add user'' appears_on: - entity.user.collection'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/AccountForm.php
    quotes:
      - '''#description'' => $this->t(''Provide a password for the new account in both fields.''), ''#required'' => TRUE,'
      - '''#title'' => $this->t(''Notify user of new account''),'
      - '''#access'' => $roles && $user->hasPermission(''administer permissions''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/RegisterForm.php
    quotes:
      - 'No email has been sent.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/config/install/user.mail.yml
    quotes:
      - 'An administrator created an account for you at [site:name]'
      - '[user:one-time-login-url]'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/config/install/user.settings.yml
    quotes:
      - 'register: visitors'
      - 'password_reset_timeout: 86400'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Controller/UserController.php
    quotes:
      - 'Time out, in seconds, until login URL expires.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/AccountSettingsForm.php
    quotes:
      - '''#title'' => $this->t(''Who can register accounts?''),'
      - '''#title'' => $this->t(''Require email verification when a visitor creates an account''),'
      - '''#title'' => $this->t(''When cancelling a user account''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.menu.yml
    quotes:
      - 'title: ''Account settings'' parent: user.admin_index'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/user.settings.yml
    quotes:
      - 'register: admin_only cancel_method: user_cancel_block'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/config/install/system.action.user_block_user_action.yml
    quotes:
      - 'label: ''Block the selected user(s)'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Entity/User.php
    quotes:
      - 'admin_permission: ''administer users'','
      - 'If the user was blocked, delete the user''s sessions to force a logout.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/AccountCancellation.php
    quotes:
      - 'Disable the account and keep its content.'
      - 'Disable the account and unpublish its content.'
      - 'Delete the account and make its content belong to the %anonymous-name user. This action cannot be undone.'
      - 'Delete the account and its content. This action cannot be undone.'
      - '''access'' => $this->currentUser->hasPermission(''administer users''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/node/src/Hook/NodeUserHooks.php
    quotes:
      - 'Unpublish nodes (current revisions).'
      - 'Anonymize all of the nodes for this old account.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Form/UserMultipleCancelConfirm.php
    quotes:
      - 'Prevent user 1 from being canceled.'
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/src/Commands/user/UserCreateCommand.php
    quotes:
      - 'user:create newuser --mail=''person@example.com'' --password=''letmein'''
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/src/Commands/user/UserRoleAddCommand.php
    quotes:
      - 'The machine name of the role to add.'
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/src/Commands/user/UserBlockCommand.php
    quotes:
      - '''user:block user3'''
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/src/Commands/user/UserCancelCommand.php
    quotes:
      - '$method = $deleteContent ? ''user_cancel_delete'' : ($reassignContent ? ''user_cancel_reassign'' : ''user_cancel_block'');'
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/docs/install.md
    quotes:
      - 'Change to the project root, and call Drupal''s vendor/bin/dr.'
  - url: https://github.com/drush-ops/drush/blob/15.0.0-rc1/drush
    quotes:
      - 'Instead of calling drush, call dr.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/OneTimeAuthentication.php
    quotes:
      - '$current - $timestamp < $timeout'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/node/src/Hook/NodeEntityHooks.php
    quotes:
      - '$nids = \Drupal::entityQuery(''node'')->condition(''uid'', $account->id())->accessCheck(FALSE)->execute();'
  - url: https://github.com/drush-ops/drush/blob/13.7.1/src/Commands/core/UserCommands.php
    quotes:
      - 'const ROLE_ADD = ''user:role:add'';'
      - 'const CREATE = ''user:create'';'
      - 'const BLOCK = ''user:block'';'
order: 2
---

Go to **People** and click **Add user**.[^1] You need the permission **Administer users**.[^11] To choose the person's roles you also need **Administer roles and permissions**. Without it the Roles boxes are not shown at all,[^2] which explains a site manager who can create accounts but not make them useful.

## Add someone

1. Enter the email address and username, and a password. The form does not let you leave the password empty.[^2] Type a long random one, because the person does not need it.
2. Tick the role that fits the job. [Roles and permissions](doc:drupal/admin/roles) explains what each may do.
3. Tick **Notify user of new account**.[^2] If you forget, no email is sent.[^3]

The email has a one-time login link, not the password.[^4] Such links expire after 24 hours by default.[^5][^6][^21] After that the person can use "Reset your password" on the login page.

## Let people register themselves

The setting is **Who can register accounts?** in **Configuration > People > Account settings**.[^7][^8] A site installed with the Standard profile starts with administrators only.[^9] A site built from a smaller profile keeps the user module's own default, which lets **any visitor** register.[^5] Check it on a site you inherit.

If you open registration, leave **Require email verification when a visitor creates an account** on.[^7] It does not stop spam accounts, only accounts with an address that cannot receive mail.

## Remove someone

**Block the account.** Select the person on the **People** page and choose **Block the selected user(s)**.[^10] Drupal ends their open sessions at once,[^11] and their name stays on what they wrote.

**Cancel account** offers four outcomes:[^12]

| Choice | Account | Content |
|---|---|---|
| Disable the account and keep its content | Blocked | Unchanged |
| Disable the account and unpublish its content | Blocked | Every content page they are the author of is taken offline [^13] |
| Delete the account and make its content belong to the Anonymous user | Deleted | Loses its author, in old revisions too [^13] |
| Delete the account and its content | Deleted | **Deleted** |

The last two cannot be undone, and the last one is offered only to people with **Administer users**.[^12] It goes by the author of each page,[^22] however many colleagues have edited it since. For a leaver who built half the site, that is the home page and everything under it. The choice that starts selected comes from **When cancelling a user account** in Account settings.[^7]

User 1 cannot be cancelled from the People list.[^14] If the leaver was using that account, change its email address and password, and see [the accounts that are different](doc:drupal/admin/access-overview#the-accounts-that-are-different).

Then change what Drupal does not control: hosting and Git access, API keys stored in configuration, and logins to connected services.

## From the command line

These need Drush. They were read from the code of Drush 15.0.0-rc1, not run:

```bash
vendor/bin/dr user:create jo --mail='jo@example.com' --password='a-long-random-one'
vendor/bin/dr user:role:add content_editor jo
vendor/bin/dr user:block jo
```

The first creates the account,[^15] the second adds a role by its machine name[^16] and the third blocks.[^17] `user:cancel` also only blocks, unless you add `--reassign-content` or `--delete-content`.[^18]

Drush 15 runs through Drupal's own `dr` command,[^19] and its old `drush` command only tells you to use `dr`.[^20] With Drush 13, type `drush` in place of `dr`.[^23]
