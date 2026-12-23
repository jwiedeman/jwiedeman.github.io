---
title: Add and remove users
summary: "Create an account in Joomla, choose how people register, and block or delete someone who leaves."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_users.sys.ini
    quotes:
      - 'COM_USERS_MENUS_ADD_USER="Add User"'
      - 'COM_USERS_MENUS_USER_MANAGER="Manage"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_users.ini
    quotes:
      - 'COM_USERS_ASSIGNED_GROUPS="Assigned User Groups"'
      - 'COM_USERS_USER_FIELD_REQUIRERESET_LABEL="Require Password Reset"'
      - 'COM_USERS_USERS_ERROR_CANNOT_SAVE_ACCOUNT_WITHOUT_GROUPS="You can''t save a user account without selecting at least one user group."'
      - 'COM_USERS_TOOLBAR_BLOCK="Block"'
      - 'COM_USERS_USERS_ERROR_CANNOT_DELETE_SELF="You can''t delete yourself."'
      - 'COM_USERS_CONFIG_FORCEMFAUSERGROUPS_LABEL="Enforce Multi-factor Authentication"'
      - 'Any user who belongs in <em>any</em> of the selected user groups will be required to enable Multi-factor Authentication before being able to use the site.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_user_joomla.ini
    quotes:
      - 'This email has your username and password to log in to {URL}'
      - 'PLG_USER_JOOMLA_FIELD_MAILTOUSER_LABEL="Notification Mail to User"'
      - 'PLG_USER_JOOMLA="User - Joomla!"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/user/joomla/joomla.xml
    quotes:
      - 'name="mail_to_user" type="radio" layout="joomla.form.field.radio.switcher" label="PLG_USER_JOOMLA_FIELD_MAILTOUSER_LABEL" default="1"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/User/User.php
    quotes:
      - '$array[''password'']  = UserHelper::genRandomPassword(32);'
      - 'I am not a Super Admin and I''m trying to make one.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/user/joomla/src/Extension/Joomla.php
    quotes:
      - 'Passwords fields are required when mail to user is set to No'
      - 'If the user is blocked, redirect with an error'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '"allowUserRegistration":"0","new_usertype":"2","guest_usergroup":"9","sendpassword":"0","useractivation":"2"'
      - '"minimum_length":"12"'
      - '"core.admin":{"8":1},"core.manage":{"7":1}'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_users/config.xml
    quotes:
      - '<option value="1">COM_USERS_CONFIG_FIELD_USERACTIVATION_OPTION_SELFACTIVATION</option>'
      - '<option value="2">COM_USERS_CONFIG_FIELD_USERACTIVATION_OPTION_ADMINACTIVATION</option>'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_users/src/Model/UserModel.php
    quotes:
      - 'Destroy all active sessions for the user after changing the password or blocking him'
      - 'Cannot block yourself.'
      - 'Don''t allow non-super-admin to delete a super admin'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Table/User.php
    quotes:
      - 'Delete the user group maps.'
      - '->delete($db->quoteName(''#__messages''))'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/components/com_content/src/Model/ArticleModel.php
    quotes:
      - '$db->quoteName(''u.name'', ''author'')'
      - '->join(''LEFT'', $db->quoteName(''#__users'', ''u''), $db->quoteName(''u.id'') . '' = '' . $db->quoteName(''a.created_by''))'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/content/info_block/author.php
    quotes:
      - '$displayData[''item'']->created_by_alias ?: $displayData[''item'']->author'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/language/en-GB/com_users.ini
    quotes:
      - 'The user has verified their email address and requests that you approve their account'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/content/info_block.php
    quotes:
      - '$displayData[''params'']->get(''show_author'') && !empty($displayData[''item'']->author)'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_content.ini
    quotes:
      - 'COM_CONTENT_FIELD_CREATED_BY_ALIAS_LABEL="Created by Alias"'
      - 'COM_CONTENT_FIELD_CREATED_BY_LABEL="Created By"'
order: 2
---

Go to **Users > Manage** and click **New**.[^1] On a new site you need to be an Administrator or a Super User,[^7] and only a Super User can create another one.[^5] Labels and defaults here are from Joomla 6.2.2.

## Add someone

1. Fill in the name, login name and email. If you leave the password empty, Joomla makes a random one.[^5]
2. On **Assigned User Groups**, tick the lowest group that covers the job. [Roles and permissions](doc:joomla/admin/roles) lists what each can do. An account cannot be saved without a group.[^2]
3. Set **Require Password Reset** to Yes.[^2]
4. Save.

Joomla then emails the new user, and **the message contains the password in plain text**.[^3] This is on by default,[^4] which is why step 3 matters. To stop it, open the plugin **User - Joomla!** under **System > Plugins** and turn off **Notification Mail to User**.[^3] You then have to type a password yourself[^6] and pass it on another way.

For anyone who can log in to the administrator, require a second factor. In **Users > Manage > Options > Multi-factor Authentication**, add the group to **Enforce Multi-factor Authentication**. Its members cannot use the site until they set one up.[^2]

## Let people register themselves

Registration is off on a new site. When you turn it on in **Users > Manage > Options**, new accounts join Registered, passwords need 12 characters, and each account waits for two steps: the person confirms the email address, then an administrator approves.[^7][^13] **New User Account Activation** can instead be None, or Self, where the person confirms by email.[^8] None invites spam accounts.

## Remove someone

**Block the account rather than delete it.** Select the person in **Users > Manage** and choose **Actions > Block**.[^2] Joomla ends their sessions[^9] and refuses further logins,[^6] and everything they wrote keeps its author.

Deleting removes the account, its group memberships and its private messages.[^10] Articles stay, but Joomla looks up the author's name from the user table each time,[^11] so the byline disappears from the article. **Created by Alias** alone does not save it. The alias is printed in place of the name,[^12] but the article page leaves out the whole line when the author's account no longer exists.[^14]

If you must delete, for example after a privacy request, first open each article that shows an author, change **Created By** to an account that will stay, and put the name to show in **Created by Alias**.[^15]

You cannot block[^9] or delete yourself,[^2] and only a Super User can remove a Super User.[^9]

Then change what the account does not control: hosting, FTP and database passwords, API tokens, and logins to third-party extensions.
