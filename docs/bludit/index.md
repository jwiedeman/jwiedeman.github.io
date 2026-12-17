---
title: Bludit
summary: A small PHP content management system that keeps everything in files. It suits blogs and simple sites on cheap hosting.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.bludit.com/
  - https://github.com/bludit/bludit/tree/3.22.0
---

Bludit is free, open source and needs no database. Settings and page details are kept as JSON, and the text of each page is a file under `bl-content/`. Copying the folder copies the site.

It is a good fit for a blog, a documentation site or a small company site run by one or two people. Look elsewhere if you need custom content types, a store, or many editors with different permissions.

Version 3.22.0 came out in May 2026. The development branch is already marked as version 4, so check that plugins and themes support the version you run.

## How it is put together

| Folder | Holds |
|---|---|
| `bl-content/` | Your pages, uploads and settings. Back this one up |
| `bl-themes/` | Themes. Each has an `index.php` that draws every page |
| `bl-plugins/` | Plugins, each in its own folder |
| `bl-kernel/` | Bludit itself. Replaced by updates |

All content uses one page type, sorted by category and tags.

Plugins add output by naming a method after a place in the page: `siteHead`, `siteBodyBegin`, `siteBodyEnd`, `pageBegin`, `pageEnd` and `siteSidebar`. The theme has to call each place, so a theme that leaves one out silences every plugin that uses it.

To add a script, use the bundled [HTML Code plugin](doc:bludit/setup/add-scripts).

## Page details for a data layer

Put this in the theme's `index.php`, above the `siteHead` line:

```php
<?php if ($WHERE_AM_I === 'page'): ?>
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?php echo json_encode(array(
    'pageTitle'    => $page->title(),
    'pageSlug'     => $page->slug(),
    'pageCategory' => $page->category(),
    'pageTags'     => $page->tags(true),
    'pageAuthor'   => $page->username(),
    'pageDate'     => $page->dateRaw()
), JSON_HEX_TAG | JSON_HEX_AMP); ?>);
</script>
<?php endif; ?>
```

`tags()` returns one comma-separated string. `tags(true)` returns a list. The `JSON_HEX_TAG` option stops a title that contains `</script>` from breaking the page.

## Measurement

Bludit includes a simple visit counter plugin, **Visits Stats**. It has no cookie consent tool, so a script added through a plugin loads for everyone unless you add one.
