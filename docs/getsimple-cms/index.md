---
title: GetSimple CMS
summary: A tiny PHP content management system that stores pages as XML files. The original project has stalled, and a community edition carries on with fixes.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/GetSimpleCMS/GetSimpleCMS
  - https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/theme_functions.php
  - https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE
  - https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/releases
  - https://nvd.nist.gov/vuln/detail/CVE-2022-41544
---

GetSimple runs small sites on cheap PHP hosting without a database. Chris Cagle created it, and volunteers took it over.

## State of the project

The last stable release of the original is [[fact:getsimple-cms#last_release]]. The repository is not archived and nobody has announced an end, but its latest changes, in early 2025, touched only the readme and the project page. Security flaws reported since then have no fix there. One of them, CVE-2022-41544, lets an attacker run code on the server through the theme editor.

**Do not start a new site on the original.** For an existing site:

- **GetSimple CMS Community Edition (CE)** is a separate project built on 3.3.16. It supports PHP 7.4 to 8 and still publishes security fixes. Version 3.3.23.1 patched a batch of reported flaws. Earlier CE versions have serious flaws of their own, so stay current.
- If nobody will install updates, move the pages to a maintained system or to plain HTML.

Both editions rely on Apache `.htaccess` files to keep visitors out of the `data/` and `backups/` folders. On Nginx, or where `.htaccess` is turned off, those folders are public unless you block them in the server's settings.

## How it works

| Folder | Holds |
|---|---|
| `data/pages/` | One XML file for each page |
| `data/other/` | Site settings and components |
| `theme/` | Themes, with a `template.php` in each |
| `plugins/` | Plugins |

There are no content types, categories or custom fields. A page has a title, text, description, keywords, a parent and a place in the menu.

Templates call functions to print the page: `get_page_title()`, `get_page_content()`, `get_site_name()`. Most print by default and return the value when you pass `FALSE`.

```php
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?php echo json_encode(array(
    'siteName'   => get_site_name(FALSE),
    'pageTitle'  => get_page_title(FALSE),
    'pageSlug'   => get_page_slug(FALSE),
    'pageParent' => (string) get_parent(FALSE)
), JSON_HEX_TAG | JSON_HEX_AMP); ?>);
</script>
```

To load a tool on every page, see [add scripts and tags](doc:getsimple-cms/setup/add-scripts).
