---
title: Add scripts and tags
summary: "Use the Additional head tags or Custom JavaScript code field in the page layout."
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.contao.org/5.x/manual/en/layout/theme-manager/manage-page-layouts/
  - https://docs.contao.org/5.x/manual/en/site-structure/website-root/
  - https://docs.contao.org/5.x/manual/en/site-structure/regular-page/
  - https://docs.contao.org/5.x/dev/framework/csp/
  - https://docs.contao.org/5.x/dev/framework/asset-management/
  - https://github.com/contao/contao/blob/6.0/UPGRADE.md
order: 1
---

## Every page that uses a layout

In the back end's theme manager, open the theme's page layouts and edit the layout. Two fields take code:

| Field | Where it goes |
|---|---|
| **Additional `<head>` tags** | The head |
| **Custom JavaScript code** | The end of the page |

```html
<script async src="https://example.com/tag.js"></script>
```

A site can have several layouts, for example one for the home page and one for articles. Add the script to each. For a script on one page only, give that page its own layout.

**External JavaScripts** in the same form is for files stored in Contao, not for addresses on other servers.

## From code

An extension or app can add to the page while it is being built:

```php
$GLOBALS['TL_HEAD'][] = '<script async src="https://example.com/tag.js"></script>';
```

Use `TL_BODY` for the end of the page.

## Content-Security-Policy

From Contao 5.3, the header can be turned on per website root. The default policy is `default-src 'self'`, which blocks external and inline scripts. Either add the host to the policy in the website root's settings, or allow it from the template that prints the script:

```twig
{% do csp_source('script-src', 'https://example.com') %}
<script async src="https://example.com/tag.js"></script>
```

The website root also has a **Reporting only** mode, which reports what would be blocked without blocking it.

## Upgrading to Contao 6

Contao 6 no longer supports `.html5` templates. If someone put a script in a customized `fe_page.html5`, the upgrade loses it. Move it to the layout fields first.

## Check that it is live

Pages with a shared cache timeout can be served from the cache until it expires, so clear the cache after a change. Then look at the page source while signed out of the back end.
