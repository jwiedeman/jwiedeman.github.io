---
title: Slow loading (LCP)
summary: Find out whether the server or the images are slow, then change the cache backend, the thumbnails, or add Varnish if your edition allows it.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/developer_guide/tools/debugger.html
    quotes:
      - "you can see which SQL queries were executed during the page loading with the execution time for each one"
      - "time spent on every step of the page loading"
      - "add the debug parameter to the URL"
      - "Do not use define('DEBUG_MODE', true); on a live store."
      - "Using debug will also make the debugger available in the customer area for the current browser session."
  - url: https://docs.cs-cart.com/latest/install/system_requirements.html
    quotes:
      - "Install Redis or APCu and set it as a CS-Cart cache backend."
      - "Install OPcache."
      - "we recommend Imagick, because it offers better performance and quality of the processed images"
  - url: https://docs.cs-cart.com/latest/developer_guide/getting_started/configuring_cscart.html
    quotes:
      - "$config['cache_backend'] = 'file';"
      - "$config['cache_redis_server'] = 'localhost';"
      - "set this if your cache size reaches Redis server memory size"
      - "$config['tweaks']['disable_block_cache'] = true;"
      - "$config['session_backend'] = 'database';"
  - url: https://docs.cs-cart.com/latest/install/useful_info/increase_performance.html
    quotes:
      - "Don't store the cache in the database, unless you know what you're doing"
      - "you must delete the languages, not just disable them"
      - "go to Administration → Languages → Manage languages"
      - "The file cache backend is used by default"
  - url: https://docs.cs-cart.com/latest/developer_guide/getting_started/cache_clearing.html
    quotes:
      - "This tracks the modified files in real time and disables block cache."
      - "We recommend to turn this setting off after you complete the development."
      - "Go to Design → Themes."
  - url: https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/technical_info.html
    quotes:
      - "This add-on is available for Multi-Vendor Ultimate and higher and Store Builder Unlim."
      - "session-dependent blocks (such as the cart) will be loaded without the cache via the ESI mechanism"
      - "requests from these users will not involve caching"
      - "only for a specific whitelist of pages"
      - "To add more pages to that list, extend the full_page_cache/varnish schema."
      - "If the data in at least one of these tables changes, the cache will be invalidated."
      - "The automatic start-up of sessions is disabled."
  - url: https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/configure.html
    quotes:
      - "It's best to leave it to a server administrator."
      - "Varnish doesn't support HTTPS"
  - url: https://docs.cs-cart.com/latest/history/4191.html
    quotes:
      - "Performance Booster: Introduced a new add-on that implements Varnish full-page caching."
  - url: https://forum.cs-cart.com/t/how-to-safely-cache-html-cloudflare-without-sid-customer-for-guests/116610
    quotes:
      - "is created even on the first anonymous GET request, which completely prevents HTML caching at the CDN level"
      - "app/addons/full_page_cache_unmanaged"
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/logos_banners_images/images_for_store.html
    quotes:
      - "It separates the page generation process from the thumbnail (image icon) generation process on that page."
      - "Not all third-party themes work correctly with this tweak (for example, issues may occur with UniTheme)."
      - "generating a large number of images at the same time may create significant load"
      - "Requires proper PHP configuration with WebP support enabled in GD or Imagick"
  - url: https://docs.cs-cart.com/latest/user_guide/settings/thumbnails.html
    quotes:
      - "You can choose to keep the original format or convert it to GIF, JPEG, or PNG."
      - "In most cases, the optimal quality level is 80%."
  - url: https://docs.cs-cart.com/latest/user_guide/addons/hidpi_displays_support/index.html
    quotes:
      - "By default, this is the case for banners."
      - "These downscaled versions have twice the resolution comparing to the standard downscaled images"
  - url: https://docs.cs-cart.com/latest/history/4141.html
    quotes:
      - "WebP image extension support was added."
  - url: https://forum.cs-cart.com/t/redirecting-missing-images-to-index-php-instead-of-page-404/74056
    quotes:
      - "'lazy_thumbnails' => false, // generate image thumbnails on the fly"
      - "CS-Cart v4.16.1"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) on CS-Cart is late for one of two reasons: PHP takes too long to build the page, or the main image is too heavy. Look at the page in the network panel. If the HTML itself is slow to arrive ([time to first byte](doc:concepts/web-performance/ttfb)), start with the server.

## See what the server is doing

Add `debug` to an admin address, such as `admin.php?debug`, and then open the storefront in the same browser. CS-Cart's debugger lists every SQL query with its time, and the time spent on each step of the page.[^1] If one query takes most of the time, find the add-on it belongs to, disable it on a test copy, and compare.

Do not set `DEBUG_MODE` on a live store. It can show the data to visitors.[^1]

## Undo development settings

Two settings are easily left on after a redesign. Both turn off the block cache, so CS-Cart rebuilds the blocks on every visit:

- **Rebuild cache automatically**, on the themes page.[^5]
- `disable_block_cache` in `local_conf.php`.[^3]

## Move the cache out of files

By default the cache is a folder of files.[^4] CS-Cart's architects recommend Redis or APCu instead, together with OPcache.[^2] In `local_conf.php`:[^3]

```php
<?php
$config['cache_backend'] = 'redis';
$config['cache_redis_server'] = 'localhost';
$config['cache_redis_global_ttl'] = 0;
```

Set the last value above zero if the cache fills Redis's memory. Sessions can move to Redis as well, with `session_backend`.[^3] Do not choose the database as the cache backend. CS-Cart warns that the tables grow large and break.[^4]

Then delete the languages you do not use, under **Administration → Languages → Manage languages**. Disabling them does not help.[^4]

## Cache whole pages

The **Performance Booster** add-on stores finished pages in Varnish. It has been part of CS-Cart since 4.19.1,[^8] and only in these editions: [[fact:cs-cart#performance_booster_editions]].[^6] Know its limits before you pay for a bigger edition:[^6]

- Signed-in customers never get cached pages. A wholesale store where everyone signs in gains nothing.
- Visitors with something in the cart get the cached page, but blocks such as the cart still go to PHP.
- Only pages on the add-on's list are cached. A developer can extend the list.
- A cached page is dropped when any database table it used changes. Frequent imports or stock updates can empty the cache all day.

Varnish does not handle HTTPS, so you also need a proxy in front of it. CS-Cart says to leave the setup to a server administrator.[^7]

A CDN rule that caches HTML does not replace it. A store owner on 4.18 found that CS-Cart sets a session cookie on the first visit, which kept Cloudflare from storing the page. CS-Cart's team pointed to the add-on's code as the example to follow.[^9] The add-on stops that automatic session.[^6]

## Make the main image lighter

**Banners.** CS-Cart resizes product photos, but by default it shows banners exactly as uploaded.[^12] Export them at the size they are shown.

**Product images.** Set sizes and quality under **Settings → General → Thumbnails**. CS-Cart suggests a JPEG quality of 80%.[^11] The format setting can keep the original or convert to GIF, JPEG or PNG. WebP is not on that list,[^11] so to serve WebP you upload WebP. That works from version 4.14.1,[^13] if the server's image library supports it.[^10]

**HiDPI add-on.** It creates versions with twice the resolution for sharp screens.[^12] Check on a phone whether the bigger file is the one that is late.

**First visit after an import.** Thumbnails are made while the page is being built, so the first visitor waits. The `lazy_thumbnails` setting in `config.local.php` separates the two.[^10][^14] It can overload a small server and does not suit every theme.[^10] If images vanish, see [thumbnails are missing](doc:cs-cart/troubleshoot/common-problems#thumbnails-are-wrong-or-missing).
