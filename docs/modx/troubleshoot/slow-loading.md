---
title: 'Slow pages'
summary: 'See how long MODX took to build the page and whether the cache was used, then fix uncached tags, needless cache clearing and sessions.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/index.md
    quotes:
      - 'Shows the total time taken to parse/render the page'
      - 'Shows how long MODX took talking to the database'
      - 'Shows the source of page, whether is database or cache'
      - 'calling Wayfinder or getResources with `!` "so the menu updates" (a content save already rebuilds the cache)'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modResponse.php
    quotes:
      - '$source = $this->modx->resourceGenerated ? "database" : "cache";'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/nested-tags.md
    quotes:
      - 'Only one branch remains in the output, but **both** branches already ran.'
      - 'Return **tag tokens and names**, not finished tags.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modCacheManager.php
    quotes:
      - 'if (!$clearPartial || $cacheHandler !== ''xPDOFileCache'') { $results[$partition] = $this->clean($partOptions);'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/caching/index.md
    quotes:
      - 'In practice you must set both settings by hand, or the flag is ignored.'
      - 'switches `refresh()` to clearing only the contexts you name, instead of the whole **resource** partition'
      - 'A handler that fails to initialize is replaced with `xPDOFileCache` and the site keeps working, so a misconfiguration is easy to miss.'
      - 'Leave it off unless database access costs more than an include from disk'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/anonymous_sessions.md
    quotes:
      - 'Setting it to "No" stops MODX from writing session entries of anonymous users to the database'
      - 'set it to No you will lock yourself out of the manager!'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/compress_js.md
    quotes:
      - 'MODX will use a compressed version of its custom JavaScript libraries'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/statcache/index.md
    quotes:
      - 'This has the advantage of bypassing MODX (and PHP) entirely'
      - 'It has the disadvantage of not allowing any dynamic content to be served.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/pdoTools/index.md
    quotes:
      - 'It allows you to check how fast the snippet is. Is it a slow SQL query, or too complicated chunk?'
      - 'pdoResources is a replacement for getResources.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/phpthumbof/index.md
    quotes:
      - 'the Output Type for the TV **must** be ''text'''
      - 'Make a 300x300 size thumbnail, with zoom cropping.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/syncsite_default.md
    quotes:
      - 'Select "Yes" to empty the cache after you save a resource by default.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/cache_resource.md
    quotes:
      - 'Partial Resource caching is configurable by resource when this feature is enabled.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/settings/compress_css.md
    quotes:
      - 'MODX will use a compressed version of its custom CSS stylesheets'
  - url: https://github.com/modxcms/pThumb
    quotes:
      - 'pThumb is a drop-in replacement for phpThumbOf.'
      - 'pThumb includes two snippets: phpthumbof and pthumb.'
  - url: https://github.com/modxcms/phpThumbOf
    quotes:
      - 'phpThumbOf is official depriciatated. Use pthumb or phpthumbsup instead.'
  - url: https://community.modx.com/t/phpthumbof-with-modx-3-0-x/6118
    quotes:
      - 'After update to MODX 3.0.x, the popular addon phpthumbof became broken.'
      - 'and it works on MODX 3.x'
order: 3
---

First find out whether MODX is slow at all. If the server answers quickly and the page still appears late, the cause is in the images and scripts, and [LCP](doc:concepts/web-performance/lcp) is the page to read.

## Let MODX time itself

Put this line in the template of a test page. The tags are part of the core:[^1]

```html
<!-- total [^t^], database [^qt^], queries [^q^], from [^s^] -->
```

Load the page twice and read the source. The second time, the last value should be `cache`.[^2]

| Result | Meaning |
|---|---|
| Says `database` every time | The page is never cached. See whether **Cacheable** is ticked in its settings[^12] |
| Says `cache`, but the total is high | An uncached tag or a plugin runs on each request |
| The first load is slow, the second fast | The cache is cleared too often |
| All fast, but the browser waits | The delay is outside MODX: see [TTFB](doc:concepts/web-performance/ttfb) |

## Tags that run on every request

Search the templates and chunks for `[[!`. Menus and lists rarely need the mark. People add it so that a menu updates, but saving a page clears the cache anyway.[^1] Keep it for output that depends on the visitor or on the request.

Then look for conditions with whole tags in both branches. MODX runs both and discards one:[^3]

```text
[[*id:is=`1`:then=`[[$homeHero]]`:else=`[[$pageHero]]`]]
```

Return only the name, and let the outer brackets make it a tag. Now one chunk runs:[^3]

```text
[[[[*id:is=`1`:then=`$homeHero`:else=`$pageHero`]]]]
```

If a list is the slow part, pdoResources from the pdoTools Extra is built to replace getResources. Its `&showLog` option shows whether the time goes to the query or the template.[^9]

## Every save empties every site

Saving a page clears the cache by default.[^11] It clears the stored pages of all contexts, not just the one that was edited.[^4] On an installation with many sites and busy editors, visitors keep arriving at an empty cache.

The setting `cache_resource_clear_partial` limits this to the context being edited, but turning it on does nothing by itself. MODX compares `cache_handler` with the exact text `xPDOFileCache`, while the default value is `xPDO\Cache\xPDOFileCache`. Set `cache_handler` to the short form as well.[^5] Test this on a copy of the site first.

If you move the cache to Redis or Memcached, read the error log afterward. When the new handler fails to start, MODX goes back to files and keeps working,[^5] so you may be paying for a server that does nothing.

`cache_db` sounds like a general speed switch, but the documentation advises leaving it off unless the database is slower than reading a file, for example on a remote server.[^5]

## A session for every visitor

MODX stores a session in the database for each visitor. If the public site has no login, cart or form that needs one, add a setting `anonymous_sessions` with the value No **to the `web` context**. Never add it to the system settings, because that locks you out of the Manager.[^6]

## Skip MODX altogether

StatCache writes finished pages to disk so that the web server can send them without starting PHP. It serves no dynamic content at all,[^8] so it suits brochure pages and not pages with uncached tags.

## Settings that do not help visitors

`compress_js` and `compress_css` apply to MODX's own Manager files.[^7][^13] They change nothing on the public site.

## Images

An image template variable holds the address of the file the editor chose, so visitors download that file at its full size unless the template does something about it. The pThumb Extra makes a smaller copy, with the options of the older phpThumbOf:[^14][^10]

```html
<img src="[[*heroImage:pthumb=`w=1600&h=900&zc=1`]]" width="1600" height="900" alt="[[*heroAlt]]">
```

The template variable's output type must be text, or the filter receives a complete `<img>` tag.[^10] We have not run this sample.

Many guides still name phpThumbOf. Its repository calls it deprecated,[^15] and users on the MODX forum report that it breaks on MODX 3 while pThumb works.[^16] [Image optimization](doc:concepts/web-performance/image-optimization) covers formats and sizes.
