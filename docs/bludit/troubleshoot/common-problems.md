---
title: Common problems
summary: Fixes for a blank site, plugins that print nothing, 404s on every page, lockouts behind a proxy, late scheduled posts and CSS edits that do not show.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/60.plugins.php
    quotes:
      - "// Check if the directory has the plugin.php"
      - "include_once($pluginPath.DS.'plugin.php');"
      - '// If the plugin is installed insert on the hooks'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/init.php
    quotes:
      - 'ini_set("display_errors", 0);'
      - "ini_set('log_errors', 1);"
      - "define('DEBUG_MODE', FALSE);"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/init.php
    quotes:
      - 'the theme requires the Alternative plugin.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/plugins.php
    quotes:
      - "// Do not display theme's plugins"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/functions.php
    quotes:
      - "// Install theme's plugin activatePlugin($themeDirectory);"
  - url: https://docs.bludit.com/en/plugins/hooks-list
    quotes:
      - 'Not all themes support the hooks listed above.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/blogx/php/sidebar.php
    quotes:
      - "Theme::plugins('siteSidebar')"
  - url: https://docs.bludit.com/en/webservers/apache
    quotes:
      - 'you need to uncomment and change the RewriteBase / like RewriteBase /bludit/'
  - url: https://docs.bludit.com/en/getting-started/upgrade-guide
    quotes:
      - 'you have to edit again .htaccess file as you did during installation'
  - url: https://docs.bludit.com/en/webservers/nginx
    quotes:
      - 'try_files $uri $uri/ /index.php?$args;'
  - url: https://github.com/bludit/bludit/blob/3.22.0/README.md
    quotes:
      - 'otherwise the login brute-force blocklist will block the proxy itself (locking out every visitor after enough failed logins)'
      - 'configure the webserver to rewrite `REMOTE_ADDR` to the real client IP before PHP sees it'
      - 'use the header `CF-Connecting-IP`'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/69.pages.php
    quotes:
      - '// Execute the scheduler'
      - 'if ($pages->scheduler()) {'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/helpers/theme.class.php
    quotes:
      - "$base . $file . '?version=' . BLUDIT_VERSION"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/abstract/plugin.class.php
    quotes:
      - '// Delete database'
      - 'Filesystem::deleteRecursive($path);'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/hit-counter/plugin.php
    quotes:
      - 'public function siteSidebar()'
order: 1
---

## The whole site is blank

This usually follows a plugin upload or an edit to one. Bludit loads the code of every folder in `bl-plugins/` on each request, whether or not the plugin is active.[^1] One syntax error stops the public site and the admin panel, so you cannot switch the plugin off from inside. We confirmed this on 3.22.0 with a broken plugin that was never activated.

1. By FTP or SSH, move the newest folder out of `bl-plugins/`. Renaming it in place is not enough.
2. Reload the site.
3. Look in PHP's error log for the file and line. Bludit hides errors on screen and sends them there.[^2]

For more detail, set `DEBUG_MODE` to `TRUE` in `bl-kernel/boot/init.php`[^2] and set it back afterwards.

## "The theme requires the Alternative plugin"

The default theme keeps its settings in a companion plugin and stops with this message if that is missing.[^3] It tells you to activate it under **Plugins**, but that screen hides theme plugins.[^4] Instead, check that `bl-plugins/alternative/` exists, go to **Themes**, activate any other theme, and then activate Alternative again. Activating a theme also activates its plugin.[^5] The theme's options go back to their defaults, because deactivating a plugin deletes its settings.[^14]

If it started after you copied the theme to a new folder, the copy needs [its own companion plugin](doc:bludit#copy-a-theme-before-you-edit-it).

## An active plugin prints nothing

Plugins print only where the theme calls them, and not all themes call every place.[^6] For scripts, check [the three lines a theme needs](doc:bludit/setup/add-scripts#if-nothing-appears).

Sidebar plugins such as Categories, Tags list and Hit Counter need `siteSidebar`.[^15] Of the four themes that come with 3.22.0, only Blog X calls it.[^7] On the others these plugins can be activated and show nothing.

## The home page works and every other page is a 404

The web server is not passing addresses to Bludit.

- **Apache, site in a subfolder:** set `RewriteBase /your-folder/` in `.htaccess`.[^8] An upgrade overwrites the file, so you have to do this again each time.[^9]
- **Apache, site at the root:** check that `mod_rewrite` is on and that the host allows `.htaccess`. The file starts with a dot, and some FTP programs skip it.
- **nginx:** it does not read `.htaccess`. It needs the vendor's rule `try_files $uri $uri/ /index.php?$args;`.[^10]

## Everybody is blocked from signing in

Behind Cloudflare or another proxy, all visitors seem to come from the proxy's address. After enough failed sign-ins, by anyone, Bludit blocks that address and so blocks you too. The same fault makes Visits Stats show a single visitor.[^11]

Have the web server restore the real address, with `mod_remoteip` on Apache or the real IP module on nginx. For Cloudflare, use the header `CF-Connecting-IP`.[^11] Bludit itself has no setting for this.

## A scheduled post is late

There is no timer. Bludit publishes due posts when somebody requests a page.[^12] On a quiet site the post waits for the next visitor, and behind a full-page cache it waits for a request that gets past the cache. A cron job that opens the site every few minutes fixes both, if it uses an address the cache does not store.

## A CSS change does not show

Bludit adds its own version number to stylesheet addresses, as in `style.css?version=3.22.0`.[^13] The address changes when you upgrade Bludit, not when you edit the file, so browsers and CDNs keep the old copy. Purge the CDN, and reload without the cache to check your work. If you edit the theme often, change that line in the theme to print the file's own date.

## Analytics numbers look wrong

- Articles called "Page not found": [the data layer needs a 404 check](doc:bludit#page-details-for-a-data-layer).
- Visits Stats disagrees with your analytics: [it counts something else](doc:bludit#measurement).
- Every page view counted twice: look for the same tag in both the HTML Code plugin and the theme.
