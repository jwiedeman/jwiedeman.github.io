---
title: Add and remove users
summary: Add people under Access → Users with a role that includes page-edit. To take access away, give them a login-disabled role or delete the account, which is permanent.
status: proven
checked: 2026-12-22
sources:
  - url: https://processwire.com/docs/user-access/permissions/
    quotes:
      - 'Enables a user to administer all other users in the system (except superusers). Enables access to the Access > Users section of the admin. Also requires page-edit permission.'
      - 'Enables a user to edit their profile and change their password.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessPageType/ProcessPageType.module
    quotes:
      - "$this->set('addLabel', $this->_('Add New'));"
  - url: https://processwire.com/docs/security/admin/
    quotes:
      - 'a user must have (at minimum) page-edit permission in one of their assigned roles (whether assigned to any templates or not). Otherwise the user will not be able to use the admin environment.'
      - "To start using it, you'll want to install the 1st party TfaTotp module."
      - 'you can enable them to be used in admin by configuring the ProcessLogin module settings (Modules > Configure > ProcessLogin)'
      - 'which can be installed in your admin under Modules > Core > Process > Forgot Password'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Inputfield/InputfieldPassword/InputfieldPassword.module
    quotes:
      - "$this->attr('minlength', 6);"
      - "$this->set('requirements', array(self::requireLetter, self::requireDigit));"
  - url: https://processwire.com/api/ref/users/
    quotes:
      - "$john = $users->add('john');"
      - "$john->addRole('editor');"
      - 'Permanently delete a user, role, or permission.'
      - '$user->hasRole($role)'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/config.php
    quotes:
      - 'Note that you must create these roles yourself in the admin.'
      - 'that user will no longer be able'
      - "'login-disabled'"
      - '$config->sessionExpireSeconds = 86400;'
      - 'How many seconds of inactivity before session expires'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Session.php
    quotes:
      - 'Session account has a login disabled role'
      - 'Session account is no longer available'
      - 'if($user->isGuest() || $user->isUnpublished()) return false;'
  - url: https://github.com/processwire/processwire/commit/95f47665dfb09635880336195b302948f471b576
    quotes:
      - "Login sessions are now associated with the account's current password. When a password is changed, other sessions for that account end."
      - 'session validation for login disabled roles'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessPageEdit/ProcessPageEdit.module
    quotes:
      - "$deleteLabel = $this->_('Delete Permanently'); // Delete permanently checkbox label"
      - 'if($deleteable && ($this->isTrash || $this->page->template->noTrash)) {'
      - "$deleteLabel = $this->_('Delete'); // Tab Label: Delete"
      - '$saveLabel = $this->_("Publish"); // Button: publish'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/install.sql
    quotes:
      - "(3,'user',3,8,0,'{\\\"useRoles\\\":1,\\\"noChildren\\\":1,\\\"parentTemplates\\\":[2],\\\"slashUrls\\\":1,\\\"pageClass\\\":\\\"User\\\",\\\"noGlobal\\\":1,\\\"noMove\\\":1,\\\"noTrash\\\":1"
      - "'FieldtypeEmail','email',9,'E-Mail Address'"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/PagePermissions.module
    quotes:
      - "if($page->id == $user->id) $deleteable = false; // can't delete self"
      - "$deleteable = false; // non-superuser can't delete superuser"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Page.php
    quotes:
      - 'The user that created this page. Returns a User or a NullPage.'
      - 'if(!$user) $user = $this->wire(new NullPage());'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessPageAdd/ProcessPageAdd.module
    quotes:
      - "don't make this page available until the user has"
order: 2
---

## Add a user

You need to be a superuser, or have a role with both `user-admin` and `page-edit`.[^1]

1. Open **[[fact:processwire#users_path]]** and choose **Add New**.[^1][^2]
2. Enter a login name and save. The account now exists, but unpublished.[^13]
3. On the next screen, enter an email address and a password, and tick the roles. By default the password needs at least six characters, with a letter and a digit.[^4]
4. Choose **Publish**.[^9] An unpublished account cannot sign in.[^7]

At least one role must include `page-edit`, or the person cannot use the admin at all.[^3] The role also has to be [allowed on the templates](doc:processwire/admin/roles#give-a-role-edit-access) they will edit. To let people change their own password, add `profile-edit` to the role.[^1]

Avoid handing out the superuser role for convenience. See [what a superuser can do](doc:processwire/admin/roles#superuser-and-guest).

For two-step login, install the vendor's TfaTotp module and enable it under **Modules → Configure → ProcessLogin**.[^3] The "forgot password" link is a separate core module, **Modules → Core → Process → Forgot Password**.[^3] It [needs a setting](doc:processwire/troubleshoot/common-problems#password-reset-stopped-working) on current versions.

## Block someone but keep the account

ProcessWire reserves a role name for this:

1. Under **[[fact:processwire#roles_path]]**, add a role called exactly `login-disabled`. It does not exist until you create it.[^6]
2. Add that role to the user and save.

The person can no longer sign in.[^6] Since version 3.0.261 it also ends a session that is already open.[^7][^8] On an older version, a session lasts until the person has been inactive for a day, which is the default limit.[^6] If it is urgent there, delete the account.

Changing the password works too: since 3.0.261 it signs the account out everywhere else.[^8]

## Delete a user

Open the user, go to the **Delete** tab, tick the box and confirm.[^9] Users skip the trash, so this is permanent.[^9][^10] You cannot delete yourself, and only a superuser can delete a superuser.[^11]

Pages the person created stay, but they lose their author: `$page->createdUser` returns an empty page object.[^12] If your templates print author names from it, block the account instead.

A departing developer usually has more than a login. Change the hosting, SFTP and database passwords as well, because anyone who can edit template files can do anything on the site.

## Add users with code

Run this in a template file, or in a script that loads ProcessWire's `index.php`. The methods come from the vendor's API reference.[^5] We have not run the sample.

```php
<?php
if(!$users->get('jane')->id) {
  $u = $users->add('jane');
  $u->of(false);
  $u->email = 'jane@example.com';
  $u->pass = 'a-long-unique-password-1';
  $u->addRole('editor');
  $u->save();
}
```

For an import, loop over your rows. Delete the script afterward, because it contains passwords. `$users->delete($u)` removes a user for good.[^5]
