---
title: Add and remove users
summary: Go to Manage → Users → Add a new user. Bludit sends no invitation, so you choose the password and pass it on yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/controllers/new-user.php
    quotes:
      - "checkRole(array('admin'));"
  - url: https://docs.bludit.com/en/security/disable-admin-user
    quotes:
      - 'Manage > Users > admin'
      - 'To enable the user again, you must set a new password.'
      - 'this content is assigned to the admin user'
      - 'ensure you have another user with the Administrator role'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/new-user.php
    quotes:
      - "$L->g('Add a new user')"
      - "'name'=>'new_username'"
      - "'name'=>'confirm_password'"
      - "'label'=>$L->g('Role')"
      - "'label'=>$L->g('Email')"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/functions.php
    quotes:
      - "$args['new_username'] = Text::removeSpecialCharacters($args['new_username']);"
      - "if (Text::length($args['new_password']) < PASSWORD_LENGTH)"
      - '// Add the user to the database'
      - '// The user admin cannot be deleted'
      - '$pages->deletePagesByUser('
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/variables.php
    quotes:
      - "define('PASSWORD_LENGTH', 6);"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/edit-user.php
    quotes:
      - "'usernameDisabled'"
      - "$L->g('Disable user')"
      - "$L->g('Delete user and keep content')"
      - "$L->g('Delete user and delete content')"
      - "if ($user->enabled()) {"
      - 'The nickname is almost used in the themes to display the author of the content'
order: 2
---

Only an Administrator can add people.[^1]

1. In the sidebar, under **Manage**, open **Users**.[^2]
2. Click **Add a new user**.[^3]
3. Fill in **Username**, **Password**, **Confirm Password**, **Role** and **Email**,[^3] then save.

Bludit only creates the account.[^4] It does not email the person, so send the sign-in address (`/admin/` unless you changed it) and the password yourself, by different routes, and ask them to change it.

- **Username:** special characters are removed when you save.[^4] It cannot be changed later: the field is locked on the profile.[^6]
- **Password:** at least six characters.[^4][^5] That is too short for a public sign-in page. Use a long random one.
- **Role:** [Author is enough](doc:bludit/admin/roles) for somebody who only writes.
- **Nickname:** set it on the profile afterwards. Themes use it to show who wrote a page.[^6]

## Remove somebody

Open the person under **Manage → Users** and go to the **Security** tab. There are three choices:[^6]

| Button | What happens |
|---|---|
| **Disable user** | They cannot sign in. The account and the pages stay. A new password brings it back[^2] |
| **Delete user and keep content** | The account goes. Their pages move to the user called `admin`[^2] |
| **Delete user and delete content** | The account and all their pages go[^4] |

Before a delete, copy the `bl-content/` folder. It holds the users and the pages.

The delete buttons appear only for an active account.[^6] To delete one that is already disabled, set a new password first and then delete it.

## The account called admin

The installer creates a user named `admin`. It cannot be deleted,[^4] because it inherits the pages of deleted users. It can be disabled, and the vendor suggests that for security. Create a second Administrator first and check that it can sign in.[^2]
