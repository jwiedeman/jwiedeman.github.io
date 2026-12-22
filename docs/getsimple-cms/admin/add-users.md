---
title: Add and remove users
summary: The Community Edition adds users through its bundled admin plugins. In the original you create an XML file by hand. Changing a password does not sign anyone out.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/setup.php
    quotes:
      - "$allowed_admin_plugins = ['massiveAdmin.php', 'simplepress.php'];"
      - "change_plugin('simplepress.php',false);"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/massiveAdmin/lang/en_US.php
    quotes:
      - "'CREATENEWUSER' => 'Create New User',"
      - "'HIDEMENUTITLE' => 'User Manager & Sections',"
      - "'USERMANAGER' => 'Manage Users',"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress.php
    quotes:
      - "['settings-sidebar', wp_i18n('TAB_USERS', 'Users'), 'users', 'users'],"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/simplepress/includes/users.php
    quotes:
      - "'Password must be at least 8 characters long.'"
      - "'You cannot delete the account you are currently logged in with!'"
      - "'The GetSimple CMS login cannot be edited.'"
      - "wp_i18n('USERS_ADD_NEW', 'Add new')"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/template/sidebar-settings.php
    quotes:
      - "i18n('SIDE_USER_PROFILE');"
  - url: https://raw.githubusercontent.com/wiki/GetSimpleCMS-CE/GetSimpleCMS-CE/Restore-Lost-Access.md
    quotes:
      - 'If somehow your user file was deleted or missing, you can manually add one by creating a new user file.'
      - '<item><USR>admin</USR><NAME/><PWD>'
      - 'The password is encrypted as a 40 digit hash using sha1.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/template_functions.php
    quotes:
      - 'return sha1($p . $logsalt);'
      - '$logsalt = sha1(GSLOGINSALT);'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/inc/login_functions.php
    quotes:
      - 'if (!passhash_is_current($PASSWD)) { $data->PWD = passhash($password);'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/cookie_functions.php
    quotes:
      - '$saltUSR = sha1($USR.$SALT);'
      - 'return TRUE; // Cookie proves logged in status.'
      - 'if(cookie_check()) { create_cookie();'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/configuration.php
    quotes:
      - "$cookie_time = '10800'; // in seconds, 3 hours"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/common.php
    quotes:
      - 'if (file_exists(GSUSERSPATH . $cookie_user_id.''.xml'')) {'
      - '$SALT = sha1(GSUSECUSTOMSALT);'
      - "define('GSBACKUSERSPATH', GSROOTPATH. 'backups/users/');"
  - url: https://cveawg.mitre.org/api/cve/CVE-2026-53952
    quotes:
      - 'allows unauthenticated attackers to create a new administrator account'
      - 'A logic flaw in GetSimple CMS (v3.4.0a and below) and GetSimpleCMS-CE (v3.3.22 and below)'
order: 2
---

Each login is one XML file in `data/users/`.[^11] Every account can change the site's code unless a plugin limits it, so read [roles and permissions](doc:getsimple-cms/admin/roles) before you hand one out.

## In the Community Edition

The installer turns on one of two admin plugins, Massive Admin or SimplePress.[^1] Both manage users.

| Step | Massive Admin[^2] | SimplePress[^3][^4] |
|---|---|---|
| Open | **Settings → User Manager & Sections** | **Settings → Users** |
| Add | **Create New User** | **Add new** |
| Change or delete | **Manage Users** | **Edit** or **Delete** in the list |

SimplePress asks for a password of at least eight characters. It does not let you change a username later or delete the account you are signed in with.[^4]

Leave dots out of usernames. Massive Admin accepts `jane.doe`, but in our test that user could not sign in, because the login form drops the dot and looks for a different file. A dash works.

## In the original

Version 3.3.16 has no screen for adding users. **Settings → User Profile**[^5] changes only the person signed in. You add a file instead:[^6]

1. Make the password hash. On Linux or macOS:

```sh
printf '%s' 'a long password' | sha1sum
```

2. Save this as `data/users/jane.xml`, with your hash. The file name must match `USR`, in lower case.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<item><USR>jane</USR><NAME/><PWD>your-40-character-hash</PWD><EMAIL>jane@example.com</EMAIL><HTMLEDITOR>1</HTMLEDITOR><TIMEZONE/><LANG>en_US</LANG></item>
```

3. Ask the person to sign in and set a new password at once under **Settings → User Profile**.

If `GSLOGINSALT` is set in `gsconfig.php`, GetSimple adds a salt before it makes the hash,[^7] so a plain hash does not work. The file also works on CE, which replaces the old SHA-1 hash with a stronger one at the first sign-in.[^8] We tested both editions. To reset a lost password, replace the `<PWD>` value in the same way.[^6]

## Remove somebody

Delete the account in the plugin, or delete the file from `data/users/`. Access ends with the person's next click, because GetSimple looks for the file on every request.[^11] Their pages stay.

**Changing the password is not enough.** The login cookie is made from the username and a site-wide salt, not the password,[^9] and each admin page renews it for another three hours.[^9][^10] In our test on both editions, a signed-in user kept access after the password changed.

To sign everybody out, set `GSUSECUSTOMSALT` to a new value in `gsconfig.php`. The cookies are built from that salt.[^11]

Then check two more places:

- Old copies of user files in `backups/users/`.[^11]
- Files in `data/users/` that nobody recognizes. On 3.3.16 and on CE up to 3.3.22, a leftover `admin/setup.php` lets a stranger create an administrator.[^12]
