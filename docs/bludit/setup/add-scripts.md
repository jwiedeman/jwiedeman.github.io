---
title: Add scripts and tags
summary: Activate the bundled HTML Code plugin and paste the script into its Head box; no theme editing is needed.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/bludit/bludit/tree/3.22.0/bl-plugins/html-code
  - https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/60.plugins.php
  - https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/index.php
order: 1
---

Bludit comes with a plugin for this.

1. Sign in as an administrator and go to **[[fact:bludit#plugins_path]]**.
2. Click **Settings** on the same plugin.
3. Under **Website**, paste the script into **Head** and save.

```html
<script async src="https://example.com/tag.js"></script>
```

| Box | Where it goes |
|---|---|
| Website → Head | Inside `<head>` on every page |
| Website → Header | Just after `<body>` |
| Website → Footer | Just before `</body>` |
| Admin area → Head, Header, Footer | The admin screens. Leave these empty for tracking |

The code is stored with the plugin's settings, so changing or updating the theme does not remove it. Deactivating the plugin does: keep a copy first.

There is no bundled Google Analytics plugin and no plugin called "Custom Code", although some guides mention both.

## If nothing appears

The plugin can print only where the theme allows it. A theme must contain these three lines in its `index.php`:

```php
<?php Theme::plugins('siteHead'); ?>
<?php Theme::plugins('siteBodyBegin'); ?>
<?php Theme::plugins('siteBodyEnd'); ?>
```

The bundled themes have them. If yours does not, add the first before `</head>`, the second after `<body>` and the third before `</body>`.

## One kind of page only

The plugin has no page rules. Use a small plugin of your own. Create `bl-plugins/my-tag/plugin.php`:

```php
<?php

class pluginMyTag extends Plugin {

    public function siteHead()
    {
        global $WHERE_AM_I;

        if ($WHERE_AM_I !== 'page') {
            return '';
        }

        return '<script async src="https://example.com/tag.js"></script>';
    }
}
```

It also needs two more files, or Bludit skips it:

`bl-plugins/my-tag/metadata.json`

```json
{ "author": "You", "version": "1.0", "compatible": "3.0" }
```

`bl-plugins/my-tag/languages/en.json`

```json
{ "plugin-data": { "name": "My tag", "description": "Loads a script on single pages." } }
```

Activate it under **Plugins**. `$WHERE_AM_I` is `home` on the front page and `page` on a single page or post.

## Page loads, caching and policies

Every click loads a full page. Bludit's core has no page cache, so a saved change shows at once. If a CDN or the web server caches pages, purge it. Bludit sends no Content-Security-Policy of its own.

## Check that it is live

View the source of the public site in a private window and search for the script's address.
