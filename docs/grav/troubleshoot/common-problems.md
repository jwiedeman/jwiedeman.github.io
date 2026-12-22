---
title: Common problems
summary: "Causes and fixes for the faults Grav sites hit most: lost theme changes, raw Twig in pages, 404s, failed admin logins, cache permissions and plugins missing after a move to Grav 2."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/getgrav/grav-theme-quark2/blob/1.1.33/README.md
    quotes:
      - 'an update copies the theme''s own files back over it'
  - url: https://learn.getgrav.org/2/content/twig-in-content
    quotes:
      - 'Twig in content is now disabled by default, and when you enable it, the content runs inside a security sandbox'
      - 'every page processes Twig in its content by default'
      - 'In Grav 1.7, any page with process.twig: true in its front matter had its content run through Twig'
      - 'files in your theme and plugins are trusted code on disk and are never sandboxed'
      - 'An explicit process.twig value on a page (true or false) always wins over the gate'
      - 'One blocked expression is enough to do that for the whole page.'
      - 'go to Configuration → Security'
      - 'Tools → Reports → Twig in Content'
  - url: https://learn.getgrav.org/2/troubleshooting/page-not-found
    quotes:
      - 'If the homepage of your Grav site loads, but any other page displays this very rough Apache-style error'
      - 'the .htaccess file is completely ignored'
      - 'you may well have left this very important file behind'
      - 'make sure your nginx.conf is configured according to sample nginx.conf'
      - 'you must configure the RewriteBase option'
      - 'do not come with the Apache rewrite module enabled by default'
  - url: https://learn.getgrav.org/2/migration/manual-migration
    quotes:
      - 'An account that only grants admin.login will be refused at the admin2 login screen.'
  - url: https://learn.getgrav.org/2/troubleshooting/invalid-security-token
    quotes:
      - 'Ensure you are running under SSL and a HTTPS URL if you have session.secure: true set'
      - 'Make sure your hostname doesn''t have underscores in it.'
      - 'Try clearing your browser session cookies'
  - url: https://learn.getgrav.org/2/troubleshooting/permissions
    quotes:
      - 'if the user you use to edit your files on the file-system is different from the user that PHP runs under'
      - 'Grav needs to write to the file-system in order to create cache and log files'
      - 'By using a shared Group between your user and PHP/Webserver account with 775 and 664 permissions'
  - url: https://learn.getgrav.org/2/migration/troubleshooting
    quotes:
      - 'if it has no flag and its dependencies: declares grav >= 1.7'
      - 'switch the wizard''s compatibility mode to Permissive'
      - 'Plugins explicitly marked incompatible are still blocked.'
      - 'Grav 2.0 requires PHP 8.3 minimum.'
      - 'path explicitly when running the CLI'
  - url: https://learn.getgrav.org/2/advanced/debugging
    quotes:
      - 'It is disabled by default, so enable it for development'
  - url: https://learn.getgrav.org/2/cli-console/grav-cli
    quotes:
      - 'logviewer Display the last few entries of Grav log'
  - url: https://learn.getgrav.org/2/troubleshooting/common-problems
    quotes:
      - 'If you are using CloudFlare for HTTPS or as a CDN, their JS-optimization'
      - 'fill in your domain name, followed by /admin'
      - 'an issue some users run into is mod_security blocking Grav''s network requests'
  - url: https://learn.getgrav.org/2/advanced/performance-and-caching
    quotes:
      - 'Deleting a page does not clear the cache as cache clears are based on folder-modified timestamps.'
  - url: https://github.com/getgrav/grav-plugin-migrate-grav/blob/1.0.26/wizard/migrate-wizard.php
    quotes:
      - "'login' => ['api.access'],"
      - 'every mirrored non-super account was locked out of everything'
order: 1
---

Start with the log. The error page visitors see hides the details,[^8] but this prints the last entries:[^9]

```bash
bin/grav logviewer
```

If a change does not show, run `bin/grav cache` before you look further. Deleting a page, for example, does not clear the cache by itself.[^11]

| Symptom | Likely cause |
|---|---|
| Theme changes vanished | The [original theme was edited](#theme-changes-vanished), then updated |
| `{{ ... }}` shows as text in a page | [Twig in content](#twig-code-shows-as-text) is off, or something in it is blocked |
| `<script>` or `<iframe>` shows as text | Grav 2 [escapes them in Markdown](doc:grav/setup/add-scripts) |
| Home page works, all others are 404 | [Rewrite rules](#only-the-home-page-works) are not applied |
| An old account cannot open the admin | It has only [Grav 1.7 permissions](#admin-login-fails) |
| Errors about writing to `cache/` | [File ownership](#cache-or-log-files-cannot-be-written) |
| A plugin is missing after the move to Grav 2 | It is [not marked for Grav 2](#a-plugin-disappeared-in-the-migration) |
| A tag or event is missing | See [events not firing](doc:grav/troubleshoot/events-not-firing) |

## Theme changes vanished

An update copies the theme's own files back over yours.[^1] Restore the files from a backup, then move the changes to a [child theme](doc:grav/setup/add-scripts#every-page).

## Twig code shows as text

Grav 2 does not run Twig written in a page's content unless you turn it on.[^2] In Grav 1.7 a page could turn it on for itself, so this is common after a migration. Templates in themes and plugins are not affected.[^2]

**Tools → Reports → Twig in Content** lists the pages concerned. The switch is under **Configuration → Security**.[^2] Know what it does first: every page on the site then runs Twig in its content, not only the one you are fixing. For one or two pages, moving the code to a template is safer.

If it is on and the code still shows, either the page sets `process: twig: false` in its frontmatter or the sandbox blocked something. One blocked expression turns off all the Twig on that page. The same report names it.[^2]

## Only the home page works

The web server is not passing addresses to Grav.[^3]

- **Apache:** check that the hidden `.htaccess` file was copied with the rest. If it is there, `AllowOverride None` makes Apache ignore it, and the fix is `AllowOverride All`. If both are right, check that Apache's rewrite module is loaded, then set `RewriteBase` in the file to match your folder.
- **Nginx:** it needs the rules from Grav's sample `nginx.conf`.

The same rules keep private folders private, so also check that [account files are protected](doc:grav/admin/access-overview#protect-the-account-files).

## Admin login fails

- **Accounts from Grav 1.7** need `api.*` permissions. One with only `admin.login` is refused.[^4] Unless it is a super administrator, it needs at least [`api.access`](doc:grav/admin/access-overview#accounts-from-grav-17).[^12]
- **"Invalid Security Token"** is a session problem. Clear the site's cookies first. Then check that you are on HTTPS if `session.secure` is on, and that the hostname has no underscore in it.[^5]
- **Too many attempts** blocks a login for a while. You can [clear it from the server](doc:grav/admin/access-overview#signing-in).

If the admin opens but behaves oddly behind Cloudflare, turn Rocket Loader off for `/admin`. If "Fetch failed" appears every time, `mod_security` on the host may be blocking requests.[^10] Grav wrote both tips for the older admin, but the new one also depends on scripts and background requests.

## Cache or log files cannot be written

Grav has to write to its own folders. It fails when the person who uploads files and the user PHP runs as are different and cannot both write.[^6] A typical trigger is running `bin/grav` or `bin/gpm` as root, which leaves files the web server cannot change.

Put both users in one group and use 775 for folders and 664 for files,[^6] and run the commands as your normal user. Do not use 777, which lets every account on the server write to the site.

## A plugin disappeared in the migration

The migration tool treats a plugin as incompatible when it does not name Grav 2, even if it would work. Look for a newer version first. If there is none, switch the tool to **Permissive** and test the plugin on the staged copy, before you replace the live site. A plugin whose author marked it as 1.7 only stays blocked.[^7]

The tool also stops if PHP is older than 8.3. The command line can use a different PHP version from the website, so call the right one by name, such as `php8.3 bin/plugin migrate-grav init`.[^7]
