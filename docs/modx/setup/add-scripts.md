---
title: 'Add scripts and tags'
summary: 'Save the script as a chunk and call it from every template, or use a plugin to add it to all pages at once.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/elements/chunks.md
    quotes:
      - '(Elements --> Chunks --> New Chunk)'
      - 'To use the Chunk, you reference it by name in your templates or in your page content.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/plugins/system-events/onwebpageprerender.md
    quotes:
      - 'Fires after a Resource is parsed, before it is rendered.'
      - '$output = &$modx->resource->_output; // get a reference to the output'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modResponse.php
    quotes:
      - 'if (strpos($this->contentType->get(''mime_type''), ''text/html'') !== false) {'
      - '''</head>'') !== false)) {'
      - 'preg_replace("/(<\/head>)/i", $js . "\n\\1"'
      - '$this->modx->invokeEvent("OnWebPagePrerender");'
      - 'if (!$this->contentType->get(''binary'')) {'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modParser.php
    quotes:
      - 'public function collectElementTags($origContent, array &$matches, $prefix= ''[['', $suffix= '']]'') {'
      - 'if (($tagOutput === null || $tagOutput === false) && $removeUnprocessed) { $tagMap[$tag[0]]= '''';'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/modx-class/reference/modx.regclientstartuphtmlblock.md
    quotes:
      - 'Register HTML to be injected before the closing HEAD tag.'
  - url: https://www.php.net/manual/en/function.preg-replace.php
    quotes:
      - 'replacement may contain references of the form'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/index.md
    quotes:
      - 'Leave a tag uncached when:'
      - 'The output is user-specific'
      - 'Saving a Resource, Element, or (in many cases) a Setting clears the cache'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/elements/template-variables/index.md
    quotes:
      - 'TVs are used to extend the default attributes available for a Resource'
      - 'TVs are [Template](building-sites/elements/templates "Templates")-specific, meaning they can only be used in'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modX.php
    quotes:
      - 'if ($contextKey !== ''mgr'' && !$this->user) { $this->user= $this->getAuthenticatedUser(''mgr'');'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/analytics/index.md
    quotes:
      - 'insert the tracking code for Google Universal Analytics (analytics.js) and/or Google Analytics (ga.js)'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/resources/content-types.md
    quotes:
      - 'MODX sends these headers with every Resource that uses the Content Type.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/maintenance/moving-your-site.md
    quotes:
      - '`Content` --> `Clear Cache`'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modUser.php
    quotes:
      - 'Determines if this user is authenticated in a specific context.'
order: 1
---

Scripts go into the elements that you edit in the Manager: chunks, templates and plugins. Use a chunk if you want each template to show what it loads. Use a plugin if no page may be missed.

## With a chunk

1. In the Manager, go to **Elements > Chunks > New Chunk**.[^1] Name it `headTags` and paste:

```html
<script async src="https://example.com/tag.js"></script>
```

2. Open each template and call the chunk before `</head>`:

```html
[[$headTags]]
</head>
```

3. Save, then choose [[fact:modx#clear_cache_path]].[^12]

Every template needs the call. Templates added later are easy to forget.

## With a plugin

A plugin covers every template, including new ones. Create one, select the **OnWebPagePrerender** event, which fires when the page is parsed and about to be sent,[^2] and use:

```php
<?php
$output = &$modx->resource->_output;
if (strpos((string) $output, '</head>') === false) {
    return;
}
$tag = '<script async src="https://example.com/tag.js"></script>';
$output = str_replace('</head>', $tag . "\n</head>", $output);
```

The check is there because the event also fires for files that are not HTML.[^3]

To leave out people who are signed in to the Manager, add the line below directly under `<?php`. When a visitor has no website login, MODX looks for a Manager login in the same session,[^9] and `isAuthenticated` tests for it.[^13] We have not run this against a live site.

```php
if ($modx->user->isAuthenticated('mgr')) return;
```

## Double brackets disappear from code

MODX reads everything between `[[` and `]]` as one of its own tags, inside scripts too, and removes a tag that it cannot resolve.[^4] JavaScript such as `[[1, 2], [3, 4]]` therefore vanishes from a chunk or template. Put a space between the brackets, or move the code to a `.js` file. Code added by the plugin above is safe, because the tags have been processed by then.[^2]

## One page or section

**One page.** Create a template variable named `headCode`, assign it to the template, put `[[*headCode]]` before `</head>`, and fill it in on that page only. A template variable works only in templates it is assigned to.[^8]

**From a snippet.** MODX can place the code before `</head>` for you:[^5]

```php
$modx->regClientStartupHTMLBlock('<script async src="https://example.com/tag.js"></script>');
```

This has three limits, all visible in the source. It works only on pages served as `text/html`. The template must contain `</head>` in lower case. And MODX inserts the block with PHP's `preg_replace`,[^3] where `$1` in the inserted text stands for the matched tag.[^6] A script that contains `$1`, common in code that rewrites text, arrives damaged. Load such a script from a file.

## Values for a data layer

Let a snippet print page values, so that quotation marks in a title cannot break the script:

```php
<?php
$data = [
    'page_id' => $modx->resource->get('id'),
    'page_title' => $modx->resource->get('pagetitle'),
];
return '<script>window.dataLayer = window.dataLayer || []; dataLayer.push('
    . json_encode($data, JSON_HEX_TAG) . ');</script>';
```

Call it as `[[pageData]]`, above the tag that reads it. These values change only when someone saves the page, and saving clears the cache. A snippet that prints anything about the visitor must be called with an exclamation mark, `[[!visitorData]]`, or one person's values are served to the next.[^7]

## Things to skip

The Analytics Extra is documented for [Universal Analytics](doc:universal-analytics) and the older `ga.js`,[^10] not for GA4. Paste the current Google tag with one of the methods above.

## Check that it works

Open the site in a private window and look for `tag.js` in the source, on one page for each template. If the tag is there but the browser blocks it, look for a Content Security Policy at the web server and in the custom headers of the page's content type, which MODX sends with each page.[^11] For other faults, see [events not firing](doc:modx/troubleshoot/events-not-firing).
