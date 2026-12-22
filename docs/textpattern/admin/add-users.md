---
title: Add and remove users
summary: A Publisher adds people under Admin > Users, and removes them by setting the role to None or deleting the account and reassigning its content.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/include/txp_admin.php
    quotes:
      - "if (has_privs('admin.edit')) {"
      - "$buttons[] = sLink('admin', 'author_edit', gTxt('create_author'), 'txp-button');"
      - "$ynr = Txp::get('\\Textpattern\\UI\\YesNoRadioSet', 'notify', 1);"
      - "$password = ($new_pass === '') ? Txp::get('\\Textpattern\\Password\\Random')->generate(PASSWORD_LENGTH) : $new_pass;"
      - "gTxt('warn_mail_unavailable'),"
      - "$clause = \" AND last_access IS NOT NULL\";"
      - "$clause = \" AND last_access IS NULL\";"
      - "// Changing password invalidates all current open sessions."
      - "$msg = array('must_reassign_assets', E_ERROR);"
      - "// Can't change your own role."
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lang/en.ini
    quotes:
      - 'tab_admin="Admin"'
      - 'tab_site_admin="Users"'
      - 'create_author="New user"'
      - 'login_name="Login"'
      - 'real_name="Real name"'
      - 'privileges="Role"'
      - 'new_password="New password"'
      - 'resend_activation="Send activation link"'
      - 'resetpassword="Send reset password link"'
      - 'changeprivilege="Change role"'
      - 'go="Go" go_back="Go back"'
      - 'assign_assets_to="Assign user’s content to"'
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/admin_config.php
    quotes:
      - "'admin.edit' => '1',"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/constants.php
    quotes:
      - "define('ACTIVATION_EXPIRY_HOURS', '168');"
      - "define('RESET_EXPIRY_MINUTES', '90');"
  - url: https://docs.textpattern.com/administration/users-panel
    quotes:
      - "Login names (usernames) can not be edited here"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/txplib_misc.php
    quotes:
      - "elseif (isset($txp_permissions[$res]) && $privs[$user] && $txp_permissions[$res]) {"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/txplib_admin.php
    quotes:
      - "if (!$log || $r['privs'] > 0) {"
  - url: https://docs.textpattern.com/administration/user-roles-and-privileges
    quotes:
      - "Content from such accounts will remain safely on the public side of the website under the account names"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/txplib_admin.php
    quotes:
      - "'textpattern' => 'AuthorID',"
      - "'txp_file' => 'author',"
      - "'txp_image' => 'author',"
      - "'txp_link' => 'author',"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Added: Publishers can set password for any user, and choose whether"
      - "Changed: Setting a new password for a user invalidates all their sessions."
      - "Added: PHPMailer for third-party SMTP delivery. See Admin>Preferences>Mail."
order: 2
---

Only a **Publisher** can add, change or remove users.[^3] [Roles and permissions](doc:textpattern/admin/roles) explains which role to give.

## Add a user

1. Go to **Admin > Users** and click **New user**.
2. Fill in **Login**, **Real name** and **Email**, and choose a **Role**.
3. Leave **Send activation link** on to email an invitation, or turn it off and type a **New password** yourself.
4. Save.[^2]

Choose the login name with care: it cannot be edited later on this panel.[^5]

The activation link works for 168 hours, which is seven days.[^4] If you turn the email off and leave the password empty, Textpattern creates a random password[^1] and does not show it. Setting a password yourself needs 4.9.2 or later.[^10]

## If the email does not arrive

The Users panel shows a warning when PHP has no `mail()` function.[^1] If there is no warning, check the spam folder, then consider sending through an SMTP service under **Admin > Preferences > Mail**, available since 4.9.0.[^10]

To send another link, tick the user in the list, choose from the menu below it and click **Go**:

- **Send activation link** works only for people who have never logged in.
- **Send reset password link** works only for people who have.[^1] It lasts 90 minutes.[^4]

If you pick the wrong one, nothing is sent. From 4.9.2 you can also open the account and set a password directly.[^10]

## Block someone but keep the account

Tick the user, choose **Change role**, pick **None** and click **Go**.[^2] Login is refused for that role,[^7] and a session that is already open loses its rights at the next request, because Textpattern reads the role from the database each time.[^6] Their articles stay public under their name.[^8]

If you suspect the account was misused, set a new password as well. Since 4.9.3 that ends all its sessions.[^10]

## Delete a user

1. Tick the user and choose **Delete**.
2. Under **Assign user's content to**, pick who takes over. Textpattern refuses to delete without this.[^1]
3. Click **Go**.

Articles, files, images and links move to the new owner,[^9] so the byline on old articles changes too. Use **None** instead if the name should stay.

You cannot change your own role.[^1] To hand a site over, make the new person a Publisher first and let them remove you.
