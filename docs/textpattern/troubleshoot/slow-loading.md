---
title: Slow loading (LCP)
summary: Set the site to Live, stop lazy-loading the article image, serve resized images and flat stylesheets, and cache pages outside Textpattern.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/vendors/Textpattern/DB/Data/core.prefs
    quotes:
      - '"production_status": { "val": "testing",'
      - '"send_lastmod": { "val": "1",'
  - url: https://docs.textpattern.com/administration/preferences-panel
    quotes:
      - "is best suited for production (live) websites and uses fewest server resources"
      - "the time it took the server to build the page (“Runtime”)"
      - "the number of database queries executed"
      - "a header is sent back instructing the visitor’s browser to use its cached version of the page"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/txplib_misc.php
    quotes:
      - "header('Cache-Control: no-cache, no-store, max-age=0');"
      - "} elseif (get_pref('send_lastmod')) {"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/setup/themes/four-point-nine/forms/misc/images.txp
    quotes:
      - "<img loading=\"lazy\" itemprop=\"url contentUrl\" src=\"<txp:image_url link='0' />\""
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/setup/themes/four-point-nine/forms/article/default.txp
    quotes:
      - "<txp:images form=\"images\" />"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Added: Automatic, dynamic thumbnail generation (tags and back-end)."
  - url: https://docs.textpattern.com/tags/image
    quotes:
      - "Whether to display the full-size (0), custom thumbnail-size (1), or an automatically-sized (2) image"
      - "The thumbnail quality percentage value from 1 to 100"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish/taghandlers.php
    quotes:
      - "$url = hu . 'css.php?n=' . urlencode($name) . '&t=' . urlencode($theme)"
      - "$url[] = hu . $skin_dir . '/' . urlencode($theme) . '/' . TXP_THEME_TREE['styles']"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/setup/themes/four-point-nine/pages/default.txp
    quotes:
      - "...or you can use (faster) external CSS files"
  - url: https://docs.textpattern.com/tags/css
    quotes:
      - "As of Textpattern 4.7.2 you can specify using physical (flat) files. As of Textpattern 4.9.0 you can output styles directly in the page sources."
  - url: https://github.com/gocom/rah_cache
    quotes:
      - "This repository was archived by the owner on Nov 15, 2026. It is now read-only."
  - url: https://plugins.textpattern.com/?q=cache
    quotes:
      - "This Textpattern plugin provides an events-driven cache solution for Textpattern CMS."
      - "3 plugin(s) found compatible with Textpattern matching your search request cache."
      - "Rah_cache is a simple, experimental full-page caching plugin"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish.php
    quotes:
      - "$css = join(n, safe_column_num('css', 'txp_css',"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lang/en.ini
    quotes:
      - 'tab_presentation="Presentation"'
      - 'tab_skin="Themes"'
      - 'skin_exported="Themes exported:'
order: 3
---

These are the settings and template faults particular to Textpattern. [Largest Contentful Paint](doc:concepts/web-performance/lcp) covers the score itself and general fixes.

## Set the site to Live

A new site starts in **Testing** mode.[^1] Outside **Live**, Textpattern tells browsers not to store any page.[^3] **Live** also uses the fewest server resources.[^2] Change it under **Admin > Preferences > Production status**.

Leave **Send "Last-Modified" header?** on, as it is by default.[^1] When nothing on the site has changed, a returning browser is told to use its own copy.[^2] This works only in Live mode.[^3]

## Stop lazy-loading the article image

The supplied 4.9 theme prints article images through the form `images`, and that form puts `loading="lazy"` on every one.[^4] The article form places it above the text,[^5] where it is often the largest thing on the screen. [Lazy loading](doc:concepts/web-performance/lazy-loading#keep-it-off-the-first-screen) delays exactly that image.

Edit **Presentation > Forms > images** and remove the attribute. [Layout shift](doc:textpattern/troubleshoot/layout-shift#fix-the-supplied-theme) has a replacement that also adds the missing size.

## Serve smaller images

The same form prints the full-size image.[^4] Since 4.9.0 Textpattern can make resized copies by itself.[^6] Ask for one with `thumbnail="2"` and a width. `quality` takes 1 to 100:[^7]

```html
<txp:image thumbnail="2" width="800" quality="75" />
```

Inside `<txp:images>` this needs no `id`. It prints no height, so [set one as well](doc:textpattern/troubleshoot/layout-shift#ask-for-the-dimensions). We have not run the sample. Compare the file size in the browser's network panel afterwards.

## Take the stylesheet out of PHP

`<txp:css format="link" />` points to `css.php`,[^8] which reads the styles from the database,[^13] so PHP runs a second time for a file that blocks rendering. The supplied theme uses it, with a comment that external files are faster.[^9] There are two other formats:[^10]

- `format="flat.link"` links the `.css` file in the theme's folder on the server.[^8] Export the theme from **Presentation > Themes** first, and again after each edit.[^14] Otherwise the file is missing or out of date.
- `format="inline"` prints the styles in the page. It suits a small stylesheet.

## Find slow templates

On a copy of the site, set the production status to **Testing** and view the source. Comments at the end give the build time and the number of database queries.[^2] If the count climbs with the length of a list, look for `<txp:article_custom>` or a plugin tag inside the form that prints each item.

## Cache whole pages

Look to the web server or a CDN first. The plugin directory lists three cache plugins.[^12] One of them, rah_cache, stores full pages, but it was archived by its author in November 2026,[^11] so do not start with it now. Whatever you use, exclude `/textpattern/` and clear the cache when you publish.
