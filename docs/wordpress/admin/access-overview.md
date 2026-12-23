---
title: 'How access works'
summary: 'Every account has a role on the site, and the role is a set of capabilities. Where to change it, how multisite differs, which other credentials open the door, and how to get back in.'
status: proven
checked: 2026-12-22
sources:
  - url: https://wordpress.org/documentation/article/roles-and-capabilities/
    quotes:
      - 'WordPress has six pre-defined roles: Super Admin, Administrator, Editor, Author, Contributor and Subscriber.'
      - 'Each role is allowed to perform a set of tasks called Capabilities.'
      - 'One particular role should not be considered to be senior to another role.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/menu.php
    quotes:
      - '__( ''All Users'' ), ''list_users'', ''users.php'''
      - '__( ''Profile'' ), ''read'', ''profile.php'''
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/options-general.php
    quotes:
      - '<?php _e( ''Anyone can register'' ); ?>'
      - '<?php _e( ''New User Default Role'' ); ?>'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/network/menu.php
    quotes:
      - '__( ''All Users'' ), ''manage_network_users'', ''users.php'''
  - url: https://developer.wordpress.org/advanced-administration/multisite/
    quotes:
      - 'The content in a Multisite has its own unique tables in the database, only the user table is shared between the instances.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/capabilities.php
    quotes:
      - '// If multisite only super admins can delete users.'
      - 'In multisite the user must have manage_network_users caps.'
  - url: https://developer.wordpress.org/advanced-administration/security/application-passwords/
    quotes:
      - 'Application Passwords cannot be used to log into wp-admin via wp-login.php.'
      - 'Application Passwords were introduced in WordPress 5.6'
      - 'See usage metadata (for example, last used time / last IP).'
      - 'Go to Users → Profile (or Users → All Users → Edit for another user).'
      - 'Individually revocable, so you can disable a single integration without changing the user’s primary password.'
  - url: https://developer.wordpress.org/advanced-administration/security/mfa/
    quotes:
      - 'You can search for two-step authentication plugins available in the WordPress.org plugin repository.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/pluggable.php
    quotes:
      - 'If false, the cookie is a browser session cookie (expires when the browser closes).'
      - '$key = wp_hash( $user->user_login . ''|'' . $pass_frag . ''|'' . $expiration . ''|'' . $token, $scheme );'
      - '$expiration = time() + apply_filters( ''auth_cookie_expiration'', 14 * DAY_IN_SECONDS, $user_id, $remember );'
      - '$expiration = time() + apply_filters( ''auth_cookie_expiration'', 2 * DAY_IN_SECONDS, $user_id, $remember );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/user-edit.php
    quotes:
      - '<?php _e( ''Log Out Everywhere'' ); ?>'
      - '<?php _e( ''Send Reset Link'' ); ?>'
  - url: https://developer.wordpress.org/cli/commands/user/reset-password/
    quotes:
      - 'Resets the password for one or more users.'
      - '$ wp user reset-password admin --skip-email --porcelain'
  - url: https://developer.wordpress.org/cli/commands/user/create/
    quotes:
      - '$ wp user create bob bob@example.com --role=author'
order: 1
---

Each account has a role, and a role is a named set of permissions that WordPress calls capabilities.[^1] [Roles and permissions](doc:wordpress/admin/roles) lists what each role can do.

## Where the settings are

| To change | Go to |
|---|---|
| People and their roles | **Users → All Users** [^2] |
| Your own account | **Users → Profile** [^2] |
| Whether strangers can sign up, and the role they get | **Settings → General**: *Anyone can register* and *New User Default Role* [^3] |
| All accounts on a multisite network | **Users → All Users** in the network admin [^4] |

## Multisite is different

A network shares one table of users between its sites, while each site keeps its own content.[^5] One login can therefore be an editor on one site and have no role on the next. Site administrators also lose powers they would have on a single site: only super admins can delete an account, and only people with network-level rights can edit someone else's.[^6]

## The other ways in

An account is not the only credential to track:

- **Application passwords** let scripts and outside services use the API as that user. They exist since version 5.6 and cannot be used on the login screen. They are listed on the user's profile, with the time and address of last use, and are revoked there one by one.[^7] They are separate from the login password, so changing that does not switch them off.
- **Hosting, SFTP and the database** bypass WordPress roles completely. Whoever can edit files or tables can make themselves an administrator. Removing a WordPress account does not touch these.

For two-factor login you need a plugin. The project's handbook lists several.[^8]

## End someone's session

A login ends when the browser closes or after 2 days, whichever comes first. If the person ticked "Remember Me", it lasts 14 days.[^9] To cut it short, edit the user and click **Log Out Everywhere**.[^10] Changing the password also ends their sessions, because the login cookie is signed with part of the password hash.[^9]

## Get back in after a lockout

If another administrator can still log in, they can open your account and click **Send Reset Link**.[^10] If nobody can, use WP-CLI on the server. The first command sets a new password for an existing account and prints it,[^11] and the second makes a new administrator:[^12]

```bash
wp user reset-password admin --skip-email --porcelain
wp user create rescue you@example.com --role=administrator
```

Replace `admin` and the address with your own, and delete the rescue account afterwards.
