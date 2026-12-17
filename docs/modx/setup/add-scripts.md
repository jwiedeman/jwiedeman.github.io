---
title: Add scripts and tags
summary: Save the script as a chunk and call it from every template, or use a plugin to add it to all pages at once.
status: reviewed
checked: 2026-12-16
applies_to: MODX Revolution 3
sources:
  - https://github.com/modxorg/Docs/blob/3.x/en/building-sites/elements/chunks.md
  - https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/plugins/system-events/onwebpageprerender.md
  - https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/modx-class/reference/modx.regclientstartuphtmlblock.md
  - https://github.com/modxcms/revolution/blob/3.x/core/src/Revolution/modResponse.php
order: 1
---

In MODX, scripts go through elements in the Manager: chunks, templates and plugins.

## With a chunk

1. In the Manager, go to **Elements > Chunks > New Chunk**. Name it `headTags` and paste:

```html
<script async src="https://example.com/tag.js"></script>
```

2. Open each template and call the chunk before `</head>`:

```html
[[$headTags]]
</head>
```

3. Save, and clear the cache.

Every template needs the call. Templates added later are easy to forget.

MODX reads `[[` and `]]` as its own tags, inside scripts too. JavaScript with nested arrays, such as `[[1, 2], [3, 4]]`, can lose that code. Put a space between the brackets, or move the code to a `.js` file.

## With a plugin

A plugin covers every template, including new ones. Create one, select the **OnWebPagePrerender** event and use:

```php
<?php
$tag = '<script async src="https://example.com/tag.js"></script>';
$output = &$modx->resource->_output;
$output = str_replace('</head>', $tag . "\n</head>", $output);
```

The event fires for resources that are not HTML as well. Those have no `</head>`, so they are left alone.

## One page or section

- **One page:** create a template variable named `headCode`, put `[[*headCode]]` in the template before `</head>`, and fill it in on that page only.
- **From a snippet:** MODX can add the code before `</head>` for you, as long as the template contains that tag:

```php
$modx->regClientStartupHTMLBlock('<script async src="https://example.com/tag.js"></script>');
```

## Caching

MODX caches elements and parsed pages. A snippet that prints visitor data must be called uncached, with an exclamation mark: `[[!mySnippet]]`. A script in a plain chunk can stay cached.

Pages reload fully on each click. If a script is blocked by a Content Security Policy, look in the web server's configuration or in the custom headers of the resource's content type.

## Check that it works

Clear the cache, open the site in a private window and look for `tag.js` in the source. Check a page from each template.
