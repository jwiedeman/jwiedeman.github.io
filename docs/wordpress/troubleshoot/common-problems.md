---
title: 'Common problems'
summary: 'Critical errors, stuck maintenance mode, pages that return 404, scheduled posts that never appear and email that never arrives: what WordPress is doing in each case, and the fix.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/menu.php
    quotes:
      - '__( ''Site Health %s'' )'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/class-wp-recovery-mode-email-service.php
    quotes:
      - 'if ( defined( ''RECOVERY_MODE_EMAIL'' ) && is_email( RECOVERY_MODE_EMAIL ) ) {'
      - 'return get_option( ''admin_email'' );'
      - 'a new link will be emailed to you if the error occurs again after it expires'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/class-wp-fatal-error-handler.php
    quotes:
      - 'There has been a critical error on this website. Please check your site admin email inbox for instructions.'
      - 'if ( ! is_multisite() && wp_recovery_mode()->is_initialized() ) {'
      - '} elseif ( is_protected_endpoint() && wp_recovery_mode()->is_initialized() ) {'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/class-wp-recovery-mode.php
    quotes:
      - 'return apply_filters( ''recovery_mode_email_rate_limit'', DAY_IN_SECONDS );'
      - 'return new WP_Error( ''non_protected_endpoint'', __( ''Error occurred on a non-protected endpoint.'' ) );'
      - 'Error not caused by a plugin or theme.'
  - url: https://wordpress.org/documentation/article/faq-troubleshooting/
    quotes:
      - 'Rename it to something like plugins.hold. This will disable all plugins.'
      - 'This restores the folder, but all plugins will remain deactivated, and you can reactivate them individually.'
      - 'just delete the .maintenance file'
      - 'WordPress uses the standard PHP mail() function'
  - url: https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
    quotes:
      - 'will log all errors, notices, and warnings to a file called debug.log in the wp-content directory'
      - 'define( ''WP_DEBUG_DISPLAY'', false );'
      - 'Alternatively, you can set it to a valid file path to have the file saved elsewhere.'
  - url: https://wordpress.org/plugins/health-check/
    quotes:
      - 'been tested with the latest 3 major releases of WordPress.'
      - 'It may no longer be maintained or supported'
      - 'where all plugins are disabled, and a default theme is used, but only for your user'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/load.php
    quotes:
      - 'If the $upgrading timestamp is older than 10 minutes, consider maintenance over.'
  - url: https://developer.wordpress.org/advanced-administration/wordpress/common-errors/
    quotes:
      - 'Reset your permalinks through Settings > Permalinks.'
      - 'mod_rewrite may not be enabled in Apache by default'
      - '“Error establishing a database connection” is usually caused by an error in your wp-config.php file.'
      - 'Your database has met its quota and has been shut down.'
  - url: https://developer.wordpress.org/plugins/cron/
    quotes:
      - 'WP-Cron does not run constantly as the system cron does; it is only triggered on page load.'
      - 'checking for updates and publishing scheduled post, utilize WP-Cron'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/class-wp-site-health.php
    quotes:
      - '$result[''label''] = __( ''A scheduled event has failed'' );'
  - url: https://developer.wordpress.org/plugins/cron/hooking-wp-cron-into-the-system-task-scheduler/
    quotes:
      - 'define( ''DISABLE_WP_CRON'', true );'
      - 'wget --delete-after http://YOUR_SITE_URL/wp-cron.php'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/pluggable.php
    quotes:
      - '$from_email = ''wordpress@'';'
      - 'Some hosts will block outgoing mail from this address if it doesn''t exist,'
order: 1
---

Start at **Tools → Site Health**.[^1] It tests several of the faults below by itself. For tags and analytics, see [Events not firing](doc:wordpress/troubleshoot/events-not-firing). For speed, see [Slow loading](doc:wordpress/troubleshoot/slow-loading).

## "There has been a critical error on this website"

A plugin, theme or custom snippet caused a fatal PHP error. WordPress can email the site's administration address [^2] a link into recovery mode, where you can log in and switch off the culprit. It does so only when a plugin or theme fails on the login page or in the admin area.[^4] An error that breaks only public pages sends nothing, so open `/wp-admin/` to trigger the email. Multisite networks never send it.[^3]

The email goes out at most once a day by default.[^4] If the address in **Settings → General** belongs to someone who left, nobody sees it. Set `RECOVERY_MODE_EMAIL` in `wp-config.php` to send it elsewhere.[^2]

If you have no email, switch the plugins off by hand. Over SFTP, rename `wp-content/plugins` to `plugins.hold`, open the Plugins screen, then rename the folder back. All plugins are now off but keep their settings. Turn them on one at a time until the error returns.[^5]

## See the real error

Put this in `wp-config.php`, above the line that says to stop editing:

```php
define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
```

Errors go to `wp-content/debug.log` and stay off the page.[^6] If your server lets visitors open that file, it shows them your errors. Give `WP_DEBUG_LOG` a path outside the web folder instead of `true`,[^6] and turn it all off when you are done.

## Find a plugin conflict

The safe way is a staging copy with all plugins off. Many guides suggest the Health Check & Troubleshooting plugin instead, whose troubleshooting mode turns plugins off for you alone. WordPress.org now warns that it has not been tested with the latest three major releases,[^7] so try it on a copy first.

## Stuck on "Briefly unavailable for scheduled maintenance"

An update was interrupted and left a file called `.maintenance` in the site's main folder. Delete it and run the update again.[^5] WordPress itself ignores the file after 10 minutes,[^8] so if the message lasts longer, suspect a cache that stored it.

## The home page works but other pages return 404

The rewrite rules are missing, often after a move to another server. Go to **Settings → Permalinks** and save without changing anything. If that does not help, Apache's `mod_rewrite` may be off, which is a job for the host.[^9]

## "Error establishing a database connection"

Usually the database name, user, password or host in `wp-config.php` is wrong. If nothing changed on your side, ask the host. The database may be down or over its quota.[^9]

## Scheduled posts do not appear

WordPress has no clock of its own. It checks for due tasks when somebody loads a page.[^10] On a quiet site, or one where a page cache answers every visit, nothing triggers the check, and posts, updates and plugin jobs all run late. Site Health reports it as "A scheduled event has failed".[^11]

Have the server call WordPress instead. Add this to the system's crontab, with your own address (this runs it every 15 minutes):

```
*/15 * * * * wget --delete-after https://example.com/wp-cron.php
```

Then stop the check on page loads with a line in `wp-config.php`:[^12]

```php
define( 'DISABLE_WP_CRON', true );
```

Set up the first part before the second, or no scheduled task runs at all.

## Emails do not arrive

WordPress hands mail to PHP's `mail()` function.[^5] By default the sender is `wordpress@` your domain, an address that may not exist, and a comment in the code admits that some hosts block it.[^13] Password resets, form notifications and shop receipts can all vanish without an error.

Use an SMTP plugin with a real mailbox or a sending service. Until then, do not treat the arrival of a form email as proof that the form works, or its absence as proof that it does not.
