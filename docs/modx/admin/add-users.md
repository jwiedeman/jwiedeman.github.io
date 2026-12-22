---
title: 'Add and remove users'
summary: 'Create the account, give it a group and a role, and end its sessions when the person leaves, because blocking alone does not.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/data/transport.core.menus.php
    quotes:
      - '''text'' => ''users'', ''description'' => ''user_management_desc'', ''permissions'' => ''view_user'','
      - '''text'' => ''access'', ''description'' => '''', ''permissions'' => ''access_permissions'','
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/lexicon/en/user.inc.php
    quotes:
      - 'If a User is not active, they will not be able to login to any Context or the manager.'
      - '''Let the user choose their own password via email'''
      - '''Show the new password on screen.'''
      - '''Email this user about their new login for this website.'''
      - 'If checked, this user will have full access to all the site and will bypass any Access Permissions checks.'
      - 'You cannot delete the last User in the Administrator group'
      - 'You cannot delete yourself!'
      - 'Your password may not contain any invalid characters'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/security-tutorials/creating-a-second-super-admin-user.md
    quotes:
      - 'click the tab marked **Access Permissions** and click the button marked **Add User Group to User**'
      - '**Role:**`Super User`'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Security/User/Create.php
    quotes:
      - '[''ttl'' => 86400]'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Security/User/Validation.php
    quotes:
      - '$this->modx->getOption(''password_min_length'', null, 12, true)'
      - 'if (!$this->modx->getOption(''allow_multiple_emails'', null, true)) {'
      - '\x7b\x7d\x2f\x5c]+$/'', $specifiedPassword)'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Security/Login.php
    quotes:
      - 'if (!$this->user->get(''active'')) {'
      - 'if ($profile->get(''blocked'')) {'
      - 'if ($setting->get(''key'') === ''allowed_ip'') {'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modX.php
    quotes:
      - '// Skip the object cache so a password change is visible on the next request.'
      - 'if (!$user->isSessionTokenValid($contextKey)) { $user->removeSessionContext($contextKey);'
  - url: https://community.modx.com/t/security-release-modx-revolution-3-2-5-and-2-8-10/9410
    quotes:
      - 'Changing a password does not log out the user’s other sessions'
      - 'Changing a password now logs out the user’s other sessions. This applies to manager and front-end users.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/maintenance/moving-your-site.md
    quotes:
      - '`Access` --> `Logout All Users` (requires the `flush_sessions` permission)'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/model/schema/modx.mysql.schema.xml
    quotes:
      - '<aggregate alias="CreatedResources"'
      - '<composite alias="Profile"'
      - '<composite alias="UserSettings"'
      - '<composite alias="UserGroupMembers"'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/xpdo/class-reference/xpdoobject/persistence-methods/remove.md
    quotes:
      - 'Delete the row behind this object, and every row reachable through a composite relation.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/failed_login_attempts.md
    quotes:
      - 'The number of times a user can attempt to login before being blocked.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/blocked_minutes.md
    quotes:
      - 'The number of minutes that a user will be blocked for if they reach their maximum number of allowed failed login attempts.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/manager/controllers/default/header.php
    quotes:
      - 'if (!$this->hasPermission($menu[''permissions''])) { continue;'
order: 2
---

Accounts are under [[fact:modx#users_path]], in the menu at the top right of the Manager.[^9] You need two permissions to see the item: `access_permissions` for the menu and `view_user` for the entry.[^1][^14]

## Add a user

1. Create a new user, and enter a username and an email address.
2. Tick **Active**. An inactive account cannot sign in anywhere.[^2]
3. Under **New Password**, choose **Let the user choose their own password via email**.[^2] The link works for 24 hours.[^4] With the other two, MODX generates a password or you type one, and you have to pass it on yourself.
4. On the **Access Permissions** tab, choose **Add User Group to User**, and pick a group and a role.[^3]
5. Save.

For a second full administrator, use the group `Administrator` and the role `Super User`.[^3] For anyone else, set up a [group and policy](doc:modx/admin/roles) first. Without a group that has access to the Manager, the account exists but cannot open it.

Leave **Sudo User** unticked. It bypasses every permission check.[^2]

If you type a password yourself, it needs at least 12 characters by default and is refused if it contains quotation marks, a semicolon, slashes, or any of `< > ( ) { }`.[^5][^2] A password from a password manager may therefore be rejected. MODX also accepts the same email address on several accounts, unless you turn off `allow_multiple_emails`.[^5]

## Remove access

Unticking **Active** or ticking **Blocked** stops the next login. In the 3.2.5 source, both are checked when someone signs in,[^6] while an open session is checked only against a token made from the password.[^7] Someone who is signed in can therefore stay in. We read this in the code and did not test it.

When a person leaves:

1. Open the account, untick **Active** and set a new password yourself, typed or generated. From version 3.2.5, a new password ends that user's other sessions. On earlier versions, and on 2.x up to and including 2.8.10, it does not.[^8]
2. On an older version, or if you want to be certain, use [[fact:modx#logout_all_path]].[^9] Everyone has to sign in again, so warn your editors to save first.
3. Change passwords the person knew outside MODX: hosting, SFTP and the database.

## Delete or deactivate

Deleting also removes the profile, the user's own settings and the group memberships. Pages the person made are linked in a looser way and stay.[^10][^11] Their "created by" field then points to an account that no longer exists, so deactivate instead if you need to know who did what.

MODX refuses to delete your own account or the last user in the Administrator group.[^2]

## Locked out after wrong passwords

By default, five failed attempts block an account[^12] for 60 minutes.[^13] The settings are `failed_login_attempts` and `blocked_minutes`. For an account that signs in from a fixed address, add a user setting named `allowed_ip` with a comma-separated list. A login from any other address is refused.[^6]
