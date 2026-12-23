---
title: Common problems
summary: Stale cached pages, unexplained 404 errors, blank screens, lost admin passwords and changes after an upgrade, with the setting behind each.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessTemplate/ProcessTemplate.module
    quotes:
      - 'Clear cache for the saved page only (default)'
      - 'Clear cache for the saved page and other pages matching selector...'
      - 'When your template output is cached, variables of this type are ignored by default.'
      - 'To disable cache when any variable is present, enter just an asterisk: * (recommended)'
      - "$labelGET = $this->_('Cache disabling GET variables');"
      - "$labelPOST = $this->_('Cache disabling POST variables');"
      - 'Clear cache for entire site*'
      - 'Clear cache for the saved page and parents (including homepage)'
      - 'Save this template and then come back here to configure your selector.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/PagePermissions.module
    quotes:
      - '// unpublished pages are not viewable'
      - '// template file does not exist'
      - '// user lacks basic view permission to page'
      - 'if the page is editable by the current user, force it to be viewable (if not viewable due to being unpublished)'
  - url: https://processwire.com/blog/posts/pw-3.0.255/
    quotes:
      - 'This logs all requests that result in a 404 to your Setup > Logs > http404 log.'
      - "So we've updated the default value (for new installations only) to allow for dynamic IP addresses, while still requiring a user-agent match."
      - '$config->sessionFingerprint = 8;'
      - "'http404', // add"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/PagePathHistory.module
    quotes:
      - 'Keeps track of past URLs where pages have lived and automatically redirects (301 permanent) to the new location whenever the past URL is accessed.'
  - url: https://processwire.com/docs/start/install/troubleshooting/
    quotes:
      - 'This indicates that Apache is not properly reading your .htaccess file.'
      - 'look into the Apache *AllowOverride* directive'
      - 'you will want to look at the RewriteBase directive, which is commented out (disabled) by default'
      - 'the ProcessWire error log is located in the file: /site/assets/logs/errors.txt'
      - 'Debug mode is not intended for live or production sites'
      - 'Note those that indicate the term "500 NOTE"'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/config.php
    quotes:
      - "$config->debugIf = '123.123.123.123'; // true if user matches this IP address"
      - "* $config->debug = false; // setting this to false required when using debugIf"
  - url: https://weekly.pw/issue/131/
    quotes:
      - 'Paste the following into a file (e.g. "reset.php") in the root folder of your site of the site and run it (php reset.php):'
      - "$admin->setAndSave('pass', 'yo123456');"
      - 'remove this script from the disk'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/admin.php
    quotes:
      - 'Please populate your $config->httpHosts setting in /site/config.php'
      - '(password reset is not available until it is populated)'
  - url: https://github.com/processwire/processwire/commit/95f47665dfb09635880336195b302948f471b576
    quotes:
      - 'Password reset (ProcessForgotPassword) now requires $config->httpHosts to be populated in /site/config.php.'
      - 'After upgrading, logged-in users will need to login again once.'
      - 'Field administration (Setup > Fields) and field imports are now available to superusers only.'
      - 'htaccess.txt has updated rules for /site/assets/ and /vendor/ directories.'
  - url: https://github.com/processwire/processwire/commit/fbd5f44a8782a54193f5f278638a1675b093fa2a
    quotes:
      - 'A find() without an include mode no longer matches through unpublished or otherwise non-viewable referenced pages, so it may return fewer pages than before.'
      - '"include=all" to the selector if you need the previous behavior.'
  - url: https://processwire.com/docs/security/admin/
    quotes:
      - 'Every failed login attempt increases that waiting period exponentially'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/PageRender.module
    quotes:
      - 'if(((int) $template->cache_time) == 0) return;'
order: 1
---

If the site is new to you, start with the logs under **Setup → Logs**, then check whether the page's template has caching on.

## A new page is missing from a list

The home page or a category page does not show something you just published. If that page's template has caching on, this is why: saving a page clears only its own stored copy by default.[^1]

Open **Setup → Templates**, choose the template of the page you *saved* (the blog post, not the list), and on the **Cache** tab change **Page Save / Cache Expiration**. "Saved page and parents" is enough when the list is a parent page or the home page. For a list elsewhere, take the option with a selector, save the template, and come back to write the selector. "Clear cache for entire site" is simpler, but a busy site then rebuilds every page after each edit.[^1]

The option works only if that template has caching on. Saving a page whose own template is not cached clears nothing at all.[^12] Then either turn its cache on, or turn the cache off for the list.

If a change to a template file or script does not show, [clear the whole cache](doc:processwire/setup/add-scripts#caching).

## A search or filter always shows the same result

The template cache ignores the query string. Visitors to `/search/?q=red` and `/search/?q=blue` get the same stored page.[^1] A server-side form that reads `utm_source` from the address has the same fault.

On the template's **Cache** tab, enter `*` in **Cache disabling GET variables**, and the same for POST if the page has a form. The vendor recommends the asterisk.[^1] Be aware that every ad click with parameters then skips the cache. On a page with no search or filter, list only the names your PHP code reads.

## A page gives a 404 but exists

Visitors get this in three cases:[^2]

- The page is unpublished. People who can edit it still see it, which is why it works for you.
- Its template has no file in `/site/templates/`. Nobody can view it then, not even a superuser.
- The guest role has no view access to the template, or to the parent page it takes its access from.

To see which addresses fail, add `http404` to the logs in `/site/config.php` (version 3.0.255 or newer). They appear under **Setup → Logs → http404**. It logs every 404, so turn it off when you are done:[^3]

```php
$config->logs = ['modules', 'exceptions', 'http404'];
```

If the page was renamed or moved, install the core module **Page Path History**. It records earlier addresses and redirects them.[^4] It cannot know about changes made before it was installed.

## The home page works but nothing else does

Apache is not reading `.htaccess`. Type some random letters at the top of the file. If the site does not break with an error 500, the server ignores the file, and `AllowOverride` has to be enabled. If it does break, remove the letters and try the `RewriteBase` line, which is off by default.[^5]

## Error 500 or a blank page

Read `/site/assets/logs/errors.txt` first.[^5] If the error comes from Apache itself, look for the lines marked "500 NOTE" in `.htaccess` and disable them one at a time.[^5]

To see the full message on screen, use debug mode. Do not set `$config->debug = true` on a live site, because everyone would see the details.[^5] Limit it to your own address instead:[^6]

```php
$config->debug = false;
$config->debugIf = '203.0.113.10';
```

## Locked out of the admin

After failed logins, ProcessWire makes you wait, and longer each time.[^11] Wait a few minutes before you conclude that the password is wrong.

If it is lost, reset it on the server. This is the community's usual recipe, published by ProcessWire Weekly.[^7] Save it as `reset.php` in the site's root folder:

```php
<?php
require 'index.php';
$admin = $users->get('admin'); // your login name
$admin->setAndSave('pass', 'a-long-unique-password-1');
```

Run `php reset.php` on the command line and delete the file at once.[^7] If you do not know the login name, find the superusers with `$users->find('roles=superuser')`.

## Password reset stopped working

Since version 3.0.261, "forgot password" refuses every request until the site lists its host names. Superusers see a notice about it in the admin.[^8][^9] In `/site/config.php`:

```php
$config->httpHosts = ['www.example.com', 'example.com'];
```

## People are signed out at random

Sites installed before version 3.0.255 tie a login to the visitor's IP address, which changes often on mobile networks. New installations check only the browser. To get that on an older site, add this to `/site/config.php`:[^3]

```php
$config->sessionFingerprint = 8;
```

## After an upgrade

Things that changed in late 2026 and look like faults:

| Version | What you notice |
|---|---|
| 3.0.261 | Everyone has to sign in again once. **Setup → Fields** is gone for anyone but superusers. `.htaccess` has new protective rules, which you must copy from `htaccess.txt` yourself[^9] |
| 3.0.262 | A `find()` that matches on a field of a referenced page, such as `categories.title=Sale`, may return fewer pages, because unpublished categories no longer count. Add `include=all` to the selector to get the old result, and check that nothing unpublished shows[^10] |
