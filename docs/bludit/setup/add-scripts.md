---
title: Add scripts and tags
summary: Activate the bundled HTML Code plugin and paste the script into its Head box; no theme editing is needed.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/html-code/plugin.php
    quotes:
      - "$html .= '<h2>'.$L->g('Website').'</h2>';"
      - '<label>Head</label>'
      - '<label>Footer</label>'
      - "return html_entity_decode($this->getValue('head'));"
      - 'public function siteBodyBegin()'
      - 'public function adminHead()'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/plugins.php
    quotes:
      - "$L->g('Activate')"
      - "$L->g('Settings')"
      - "$L->g('This plugin may not be supported by this version of Bludit')"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/controllers/plugins.php
    quotes:
      - "checkRole(array('admin'));"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/abstract/plugin.class.php
    quotes:
      - "$this->filenameDb = PATH_PLUGINS_DATABASES . $this->directoryName . DS . 'db.php';"
      - 'Filesystem::deleteRecursive($path);'
      - 'if ($root[0] == $bluditRoot[0] && $root[1] == $bluditRoot[1])'
  - url: https://docs.bludit.com/en/themes/include-plugins
    quotes:
      - 'these functions are executed in different places in the theme'
      - "Theme::plugins('siteBodyBegin');"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/index.php
    quotes:
      - "Theme::plugins('siteHead');"
      - "Theme::plugins('siteBodyEnd');"
      - 'If the user is watching the frontpage the variable takes the value "home"'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/url.class.php
    quotes:
      - "$this->setWhereAmI('page'); $this->notFound = true;"
      - '// Returns where is the user, home, pages, categories, tags..'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/99.header.php
    quotes:
      - "header('X-Powered-By: Bludit');"
  - url: https://github.com/bludit/bludit/blob/3.22.0/README.md
    quotes:
      - 'If your website is behind some kind of server cache system'
order: 1
---

Bludit comes with a plugin for this. Only an administrator can reach it.[^3]

1. In the admin sidebar, go to **[[fact:bludit#plugins_path]]**.[^2]
2. Click **Settings** on the same plugin.[^2]
3. Under **Website**, paste the script into **Head**[^1] and save.

```html
<script async src="https://example.com/tag.js"></script>
```

| Box | Where it goes[^1] |
|---|---|
| Website → Head | Inside `<head>` on every page |
| Website → Header | Just after `<body>` |
| Website → Footer | Near the end of `<body>` |
| Admin area → Head, Header, Footer | The admin screens. Leave these empty for tracking |

The code is stored in `bl-content/databases/plugins/html-code/`, so changing or updating the theme does not remove it. Deactivating the plugin deletes that folder and your code with it.[^4] Keep a copy first.

## If nothing appears

A plugin can print only where the theme allows it. The theme must contain these three lines:[^5]

```php
<?php Theme::plugins('siteHead'); ?>
<?php Theme::plugins('siteBodyBegin'); ?>
<?php Theme::plugins('siteBodyEnd'); ?>
```

The bundled themes have them, in `index.php`[^6] or in the `php/head.php` that it includes. If yours does not, add the first before `</head>`, the second after `<body>` and the third before `</body>`.

## One kind of page only

The HTML Code plugin has no page rules. Use a small plugin of your own. We ran this one on 3.22.0. Create `bl-plugins/my-tag/plugin.php`:

```php
<?php

class pluginMyTag extends Plugin {

    public function siteHead()
    {
        global $WHERE_AM_I, $url;

        if ($WHERE_AM_I !== 'page' || $url->notFound()) {
            return '';
        }

        return '<script async src="https://example.com/tag.js"></script>';
    }
}
```

`bl-plugins/my-tag/metadata.json`:

```json
{ "author": "You", "version": "1.0", "compatible": "3.22" }
```

`bl-plugins/my-tag/languages/en.json`, which gives the plugin its name in the list:

```json
{ "plugin-data": { "name": "My tag", "description": "Loads a script on single pages." } }
```

Activate it under **Plugins**. Test on a copy of the site first: [a syntax error in any plugin folder takes the whole site down](doc:bludit/troubleshoot/common-problems#the-whole-site-is-blank).

The `compatible` value is compared with the first two numbers of your Bludit version.[^4] If they differ, the plugin still runs, but an **Update** badge appears next to its version in the list.[^2]

`$WHERE_AM_I` is `home` on the front page[^6] and `page` on a single page or post. A missing address also counts as `page`,[^7] which is why the code checks `notFound()`.

## Caching and security headers

Bludit's core has no page cache, so a saved change shows at once. If a CDN or the web server caches pages, purge it.[^9] Bludit's own page header code sets the status and `X-Powered-By` and nothing else,[^8] so a [Content Security Policy](doc:concepts/security/csp-violations) that blocks your script comes from the web server, a CDN or a plugin.

## Check that it is live

View the source of the public site in a private window and search for the script's address.
