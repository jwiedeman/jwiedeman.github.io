---
title: How access works
summary: "Joomla decides what people can do through group permissions, and what they can see through access levels. The two are set separately."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '(2, 1, 8, 15, ''Registered''), (3, 2, 9, 14, ''Author''), (4, 3, 10, 13, ''Editor''), (5, 4, 11, 12, ''Publisher''), (6, 1, 4, 7, ''Manager''), (7, 6, 5, 6, ''Administrator''), (8, 1, 16, 17, ''Super Users''), (9, 1, 2, 3, ''Guest'')'
      - '(1, ''Public'', 0, ''[1]''), (2, ''Registered'', 2, ''[6,2,8]''), (3, ''Special'', 3, ''[6,3,8]''), (5, ''Guest'', 1, ''[9]''), (6, ''Super Users'', 4, ''[8]'')'
      - '"guest_usergroup":"9"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Access/Access.php
    quotes:
      - 'Get all groups that the user is mapped to recursively.'
      - 'Check to see if the group is mapped to the level.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Access/Rule.php
    quotes:
      - 'Implicit deny by default.'
      - 'An explicit deny wins.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_users.sys.ini
    quotes:
      - 'COM_USERS_MENUS_GROUPS="Groups"'
      - 'COM_USERS_MENUS_LEVELS="Access Levels"'
      - 'COM_USERS_MENUS_USER_MANAGER="Manage"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/mod_menu.ini
    quotes:
      - 'MOD_MENU_CONFIGURATION="Global Configuration"'
      - 'MOD_MENU_COM_ACTIONLOGS="User Actions Log"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/User/User.php
    quotes:
      - 'Check for the configuration file failsafe.'
      - 'The root_user variable can be a user ID (integer) or a username (string).'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/components/com_users/src/Model/ResetModel.php
    quotes:
      - 'Make sure the user isn''t a Super Admin.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Console/ChangeUserPasswordCommand.php
    quotes:
      - 'protected static $defaultName = ''user:reset-password'';'
      - 'Please enter a username'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/lib_joomla.ini
    quotes:
      - 'Note that <em><strong>Denied</strong></em> will overrule any inherited setting and also the setting in any child group, component or content.'
order: 1
---

Every user belongs to one or more groups. A group carries two unrelated things: **permissions**, which say what its members can do, and membership of **access levels**, which say what they can see. Giving someone the right to edit articles does not show them a hidden menu, and showing them a page does not let them edit it. The details below were read from the code of Joomla 6.2.2.

## Groups

Groups form a tree. A child group has everything its parents have, because Joomla collects all of a user's groups, parents included, before it checks anything.[^2] A new site has these:[^1]

- Public
  - Guest
  - Registered, then Author, then Editor, then Publisher
  - Manager, then Administrator
  - Super Users

The two working branches are separate. Publisher is not a step below Manager. [Roles and permissions](doc:joomla/admin/roles) shows what each group can do.

## Access levels

An article, module or menu item has one access level. Each level is a list of groups:[^1]

| Level | Groups in it |
|---|---|
| Public | Public, so everyone |
| Guest | Guest, so only visitors who are not logged in |
| Registered | Registered, Manager, Super Users |
| Special | Author, Manager, Super Users |
| Super Users | Super Users |

Child groups count too, so an Editor sees Special content. A custom group placed directly under Public sees no Registered content until you add it to that level. This is the usual reason a new "members" group finds an empty page. Put it under Registered, or tick it in the level.

Content set to Guest disappears when a visitor logs in. That is right for a sign-up banner and wrong for anything else.

## Where the settings are

| To change | Go to |
|---|---|
| People | **Users > Manage** [^4] |
| Groups | **Users > Groups** [^4] |
| Access levels | **Users > Access Levels** [^4] |
| Site-wide permissions | **System > Global Configuration > Permissions** [^5] |
| One component's permissions | That component's **Options > Permissions** |

An action nobody has allowed is denied. An explicit **Denied** beats an **Allowed** from any other group the person is in,[^3] and no child group or single item can undo it.[^9] Leave a permission at Not Set or Inherited unless you mean "never".

## Get back in when the Super User is locked out

The password reset form on the site refuses Super Users.[^7] With access to the server there are two ways in:

- Run `php cli/joomla.php user:reset-password` from the site's folder. It asks for the username and the new password.[^8]
- Add `public $root_user = 'yourname';` inside the class in `configuration.php`, with your login name. Joomla then treats that account as a Super User whatever its groups.[^6] The account must still be able to log in. Remove the line as soon as the groups are repaired.
