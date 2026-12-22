---
title: 'Common problems'
summary: 'Critical security holes from late 2026, changes that do not show, a blank Manager or site, failed upgrades, and accounts that cannot sign in.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://community.modx.com/t/security-release-modx-revolution-3-2-5-and-2-8-10/9410
    quotes:
      - 'Someone who can reach an unfinished or unlocked setup wizard can run code on the server without logging in'
      - 'Also delete any renamed copies, such as setup_old/ or setup.bak/.'
      - 'Highest severity: Critical (CVSS 9.8)'
  - url: https://community.modx.com/t/modx-tinymce-extra-sql-injection-and-account-takeover/9426
    quotes:
      - 'It has been exploited on at least one live site.'
      - 'If its files are still on the server, the site is at risk.'
      - 'TinyMCE is no longer maintained and will not be patched. Replace it with TinyMCE Rich Text Editor 3.1.8 or later.'
      - 'is a separate Extra and does not have this vulnerability.'
      - 'Plugins you don’t recognize, or existing plugins with unexpected code'
      - 'Confirm that assets/components/tinymce/ and core/components/tinymce/ are gone or empty.'
      - 'Restore the files and database from a backup made before the compromise'
      - 'Reset the passwords of all manager users and end all active sessions.'
  - url: https://community.modx.com/t/modx-gallery-extra-remote-code-execution/9341
    quotes:
      - 'Gallery 2.0.5 fixes a vulnerability that lets an unauthenticated remote visitor run code on the server. This has been exploited on at least one live site.'
      - 'Empty assets/components/gallery/cache/.'
  - url: https://community.modx.com/t/modx-ajaxupload-extra-remote-execution-and-others/9287
    quotes:
      - 'Four security vulnerabilities have been fixed in AjaxUpload 2.1.0. Two allow a remote visitor to run code on the server without logging in.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/faqs-and-troubleshooting.md
    quotes:
      - 'Clear or rename `core/cache/` (a corrupt cache is a frequent cause).'
      - 'Check `core/cache/logs/error.log` for the real PHP error.'
      - 'file locking while writing cache files can leave blank pages or 500s after saving until you clear `core/cache/`'
      - '''use_flock'' => false,'
      - 'Failed JS/CSS loading or a bad cache.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/elements/static-elements.md
    quotes:
      - 'MODX only checks the contents of the file when the element is requested uncached, so be sure to clear the cache while developing.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/syncsite_default.md
    quotes:
      - 'Select "Yes" to empty the cache after you save a resource by default.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/maintenance/upgrading.md
    quotes:
      - 'outdated extras commonly cause fatal errors after a core update and can lock you out of the Manager.'
      - 'your FTP program must *merge* folders, not replace them.'
      - 'Choosing "New Installation" will overwrite your database.'
      - 'setup''s own PHP system test still only fails below 7.4'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/maintenance/upgrading/troubleshooting.md
    quotes:
      - 'This occurs when you erase the `core/config/config.inc.php` file.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/friendly-urls.md
    quotes:
      - 'Until rewrites work, enabling Friendly URLs in MODX will 404 on pretty paths.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/maintenance/session-garbage-collection.md
    quotes:
      - 'If `session.gc_probability` is `0`, `gc()` never runs.'
      - 'That cron does **not** touch the MODX session table.'
      - 'especially Debian and Ubuntu, `session.gc_probability` is `0` because the OS cleans **file** sessions with a cron job.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/troubleshooting-security/resetting-a-user-password-manually.md
    quotes:
      - 'In many cases, this can easily be resolved by having the user use the Forgot Password link on the login form.'
      - 'Be extremely careful when using a script like this!'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/server-requirements.md
    quotes:
      - 'The minimum was raised to **PHP 8.1 in MODX 3.2**'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/_build/data/transport.core.menus.php
    quotes:
      - '''text'' => ''eventlog_viewer'','
order: 1
---

Start with the error log. In the Manager it is **Admin > Reports > Error Log**.[^14] If the Manager does not open, read `core/cache/logs/error.log` on the server.[^5]

## Security holes to close first

Check these on any site you take over. All of them let a stranger take control without a login, and two were being used in attacks when they were announced in late 2026.

| What to look for | Do this |
|---|---|
| A `setup/` folder in the site root, or a renamed copy such as `setup_old/` | Delete it. An unlocked installer lets anyone run code on the server[^1] |
| `assets/components/tinymce/` | Uninstall the old TinyMCE Extra, then delete this folder and `core/components/tinymce/`, even if nobody uses the editor. It will not be fixed. Its replacement is TinyMCE Rich Text Editor (`tinymcerte`) 3.1.8 or later, a separate Extra without this fault[^2] |
| Gallery 2.0.4 or older | Update to 2.0.5 or later, then empty `assets/components/gallery/cache/`, because the update leaves an attacker's files there[^3] |
| AjaxUpload 2.0.6 or older | Update to 2.1.0 or later[^4] |

Then update MODX to 3.2.5 or later. An update does not undo a break-in, so also look for plugins, users and PHP files that nobody recognizes. If you find any, restore a backup from before the break-in, reset every Manager password, end all sessions and change the database password.[^2]

## A change does not show

Choose [[fact:modx#clear_cache_path]], then reload in a private window. If the change now shows, find out why the cache was not cleared:

- **Someone unticked Empty Cache** when saving the page. It is on by default.[^7]
- **The element is stored in a file.** MODX reads the file again only when the element is not cached, so a new version arriving by Git or SFTP stays invisible.[^6] Clear the cache as the last step of each deployment.
- **Another cache sits in front of MODX**, such as a CDN or a static-page Extra. Clear that too.

If the old value belongs to a visitor or a form, the tag is cached when it should not be. See [values that are old](doc:modx/troubleshoot/events-not-firing#the-values-are-old-or-belong-to-someone-else).

## Blank pages or error 500

A damaged cache is a frequent cause. Delete the contents of `core/cache/`, but copy the error log out first, because it is stored in there.[^5]

If public pages go blank after a save and come back when you clear the cache, the host may handle file locks badly. Add `use_flock` to the existing `$config_options` array in `core/config/config.inc.php`:[^5]

```php
$config_options = array(
    'use_flock' => false,
);
```

If only the Manager is blank or says "undefined", its scripts did not load or its cache is bad. Clear `core/cache/` and do a hard refresh in the browser.[^5]

## The upgrade went wrong

**Setup offers only "New Installation".** Stop, because that choice overwrites the database.[^8] Setup cannot find `core/config/config.inc.php`, usually because the upload replaced the `core` folder and did not merge into it. Restore that file from your backup and start again.[^9]

**Fatal errors right after the upgrade.** An outdated Extra is a common cause, and it can lock you out of the Manager.[^8] Update all Extras before the core.

**Setup passed but the site fails on PHP.** Version 3.2 and later need PHP [[fact:modx#min_php]].[^13] The installer's own check still accepts 7.4,[^8] so confirm the version with your host.

## Only the home page works

Friendly URLs need rewrite rules in the web server. If they are turned on in MODX without those rules, every other address returns 404.[^10]

## Nobody can sign in

Try **Forgot Password** on the login form first. It needs working email. Without email, the MODX documentation has a [script that sets a new password](https://github.com/modxorg/Docs/blob/3.x/en/building-sites/client-proofing/security/troubleshooting-security/resetting-a-user-password-manually.md). Run it from the command line, outside the web root, and delete it afterward.[^12] Anyone who can open it in a browser can run it.

## The database keeps growing

Look at the size of the `modx_session` table. MODX stores visitor sessions there and relies on PHP to remove the old ones. On many Debian and Ubuntu servers, `session.gc_probability` is 0, so nothing is ever removed, and the system's own cleanup job does not touch this table. Set it to 1.[^11] If the public site has no logins or forms, you can also [stop sessions for visitors](doc:modx/troubleshoot/slow-loading#a-session-for-every-visitor).
