---
title: Add scripts and tags
summary: 'Use the script fields in the page layout, or edit the layout template if the layout is a "Twig layout with slots".'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/modules.xlf
    quotes:
      - 'Manage themes, front end modules, page layouts or image sizes'
      - 'Add or edit Twig templates'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_layout.xlf
    quotes:
      - 'Here you can add individual tags to the'
      - 'The JavaScript code which will be inserted at the bottom of the page.'
      - 'Here you can add external JS files from the file system.'
      - 'Twig layout with slots'
  - url: https://docs.contao.org/5.x/manual/en/site-structure/website-root/
    quotes:
      - 'The default is default-src ''self'' - meaning only resources from the current domain will be accepted.'
      - 'This enables a mode where the browser does not enforce the Content Security Policies, but still reports on them.'
      - 'The assignment automatically applies to all sub pages without a page layout.'
      - 'Alternatively, a separate, different page layout for sub pages can be assigned here.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_layout.php
    quotes:
      - '''modern'' => ''{title_legend},name,type;{image_legend:hide},lightboxSize,defaultImageDensities;{modules_legend},template,modules'''
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/page/layout.html.twig
    quotes:
      - '{% block end_of_head %}'
      - '{% block end_of_body %}'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/src/Controller/Backend/TemplateStudioController.php
    quotes:
      - '#[IsGranted(''ROLE_ADMIN'', message: ''Access restricted to administrators.'')]'
  - url: https://docs.contao.org/5.x/manual/en/faq/
    quotes:
      - 'vendor/bin/contao-console cache:clear --no-warmup'
  - url: https://docs.contao.org/5.x/dev/framework/asset-management/
    quotes:
      - 'Contains HTML code to be included before </body>.'
      - 'Contains HTML code to be included in the <head> of the document.'
  - url: https://docs.contao.org/5.x/dev/reference/hooks/generatePage/
    quotes:
      - 'The generatePage hook does not work when using the modern "Twig layout with slots" layout type.'
  - url: https://docs.contao.org/5.x/dev/reference/events/
    quotes:
      - 'This event is dispatched when the layout of a page using a modern "Twig layout with slots" is built.'
      - 'This feature is available in Contao 5.7.1 and later. This event is dispatched'
  - url: https://docs.contao.org/5.x/dev/framework/csp/
    quotes:
      - 'Contao 5.3 introduced support for Content Security Policies'
      - '{% do csp_source('
      - 'The method will automatically not add the source, if no source list had been set yet for the given directive'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/pages/PageRegular.php
    quotes:
      - 'Add a nonce to the <script> tags since we consider this safe user input.'
      - '$strHeadTags .= $strHead . "\n";'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - 'The browser compares the two values, and loads the resource only if they match.'
  - url: https://github.com/contao/contao/blob/6.0/UPGRADE.md
    quotes:
      - 'Contao 6 no longer supports .html5 templates. Use Twig templates instead.'
  - url: https://docs.contao.org/5.x/manual/en/performance/http-caching/
    quotes:
      - 'use the "Purge the shared cache" option in the "Maintenance" menu'
      - 'all responses generated with this page layout will be invalidated automatically'
  - url: https://docs.contao.org/5.x/dev/internals/experimental-features/
    quotes:
      - 'The modern page layout logic based on Twig and Slots, since Contao 5.6'
order: 1
---

Scripts belong to the page layout, so first find out which layout a page uses and what type it is. Open **Layout → Themes**, then the theme's page layouts,[^1] and look at **Layout type**. Before Contao 5.6 there was only the default type.[^16]

## Default layout

Two fields in the layout take code:[^2]

| Field | Where the code goes |
|---|---|
| **Additional `<head>` tags** | The head |
| **Custom JavaScript code** | The bottom of the page |

```html
<script async src="https://example.com/tag.js"></script>
```

**External JavaScripts** in the same form is for files stored in Contao, not for addresses on other servers.[^2]

A layout applies to the pages it is assigned to and to all pages below them that have no layout of their own.[^3] Add the script to every layout in use. For a script on one page only, duplicate the layout and assign the copy to that page. If the page has pages below it, select the original layout as its **Subpage layout**, or they inherit the script.[^3]

## Twig layout with slots

This type has none of those fields. Its form offers a template and the modules to place in it, and nothing for scripts.[^4] The code goes into the layout template, which has a block for the end of the head and one for the end of the body.[^5]

An administrator can edit templates under **Layout → Template Studio**.[^1] Nobody else can open it.[^6] This example, which we have not run on a live site, extends the standard template as `templates/page/layout.html.twig`:

```twig
{% extends "@Contao/page/layout.html.twig" %}

{% block end_of_head %}
    {{ parent() }}
    <script async src="https://example.com/tag.js"></script>
{% endblock %}
```

Keep `parent()`. The block also prints the style sheets and scripts that extensions add.

If the change does not appear, rebuild the application cache with `vendor/bin/contao-console cache:clear`.[^7]

## From code

An extension or app can add to the page while it is being built. Use `TL_HEAD` for the head and `TL_BODY` for the end of the body:[^8]

```php
$GLOBALS['TL_HEAD'][] = '<script async src="https://example.com/tag.js"></script>';
```

The `generatePage` hook is the usual place for page data such as a [data layer](doc:concepts/tracking/data-layers), but it does not run for Twig layouts with slots. Those have the `LayoutEvent` instead,[^9] from Contao 5.7.1.[^10] Whatever you add becomes part of the page in the shared cache, so never put a visitor's own data there.

## Content-Security-Policy

Since Contao 5.3 each website root can send this header.[^11] The default policy is `default-src 'self'`, which accepts only resources from the site's own domain.[^3] What happens to your script then depends on where you put it:

- **Custom JavaScript code:** Contao adds a nonce to every `<script>` tag in this field,[^12] and a browser loads a script whose nonce matches the policy.[^13]
- **Additional `<head>` tags:** the code is printed without a nonce.[^12] Add the script's host to the policy in the website root. An inline script here stays blocked unless the policy allows it.
- **A template:** allow the host next to the script.[^11]

```twig
{% do csp_source('script-src', 'https://example.com') %}
<script async src="https://example.com/tag.js"></script>
```

`csp_source` does nothing when the policy has no list for that directive or its fallback.[^11] None of this covers other hosts from which the script loads more code, or the addresses it sends data to. Add the first to `script-src` and the second to `connect-src`. Start with **Reporting only**, which reports violations without blocking anything.[^3]

## Upgrading to Contao 6

Contao 6 does not support `.html5` templates.[^14] A script that someone put into a customized `fe_page.html5` is lost in the upgrade. Move it to the layout fields first.

## Check that it is live

Look at the page source in a private window. Saving a layout clears the cached pages that use it.[^15] If an old copy is still served, use **Purge the shared cache** under **System → Maintenance**.[^15]
