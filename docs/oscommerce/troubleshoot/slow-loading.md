---
title: "Slow loading (LCP)"
summary: "In osCommerce 4 the main banner is lazy-loaded whatever you choose, and testing with the browser cache off makes the server look slower than it is. In 2.3, compression and caching start switched off."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/Info.php
    quotes:
      - "if (is_file($filePath . $cssFile) && !self::isAdmin() && @$_SERVER['HTTP_CACHE_CONTROL'] != 'no-cache') {"
      - "if (self::themeSetting('dev_mode')) {\n            $filePath .= date(\"U\");"
      - "@$_SERVER['HTTP_CACHE_CONTROL'] != 'no-cache' && !self::themeSetting('dev_mode')) {"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
    quotes:
      - "Browsers usually add no-cache to requests when users are force reloading a page."
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/boxes/Banner.php
    quotes:
      - "$attributes['loading'] = 'lazy';"
      - "if (@$this->settings[0]['preload']) {"
      - "'rel' => 'preload', 'href' => $banners[0]['banners_image_url'], 'as' => 'image'"
      - "if (!$dontUseWebp) {"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/design/boxes/views/banner.tpl
    quotes:
      - "speed optimisation LCP"
      - "{if $settings.designer_mode == 'expert'}"
      - "{$smarty.const.LAZY_LOAD_IMAGES}:"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "TEXT_PRELOAD','admin/main','Preload'"
      - "LAZY_LOAD_IMAGES','admin/main','Lazy load images'"
      - "BOX_IMAGE_SETTINGS','admin/main','Image Settings'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/themes/basic/design/settings.tpl
    quotes:
      - "Minimize javascript"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/classes/Images.php
    quotes:
      - "if (!function_exists('imagewebp')) return false;"
      - "if (is_file($path . rawurldecode($webpName))) {"
      - "stripos($_SERVER['HTTP_USER_AGENT'], 'Chrome') === false && stripos($_SERVER['HTTP_USER_AGENT'], 'Firefox') === false"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/install/oscommerce.sql
    quotes:
      - "'GZIP_COMPRESSION', 'false'"
      - "'USE_CACHE', 'false'"
      - "'STORE_PAGE_PARSE_TIME', 'false'"
      - "'STORE_DB_TRANSACTIONS', 'false'"
      - "VALUES ('10', 'Logging'"
      - "VALUES ('11', 'Cache'"
      - "VALUES ('14', 'GZip Compression'"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/product_info.php
    quotes:
      - "tep_image(DIR_WS_IMAGES . $product_info['products_image'], addslashes($product_info['products_name']))"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/modules/boxes/bm_categories.php
    quotes:
      - "if ((USE_CACHE == 'true') && empty($SID)) {"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the measure and the general fixes. This page has what is particular to osCommerce, read in the code of 4.14 and 2.3.4.1.

## osCommerce 4

### Measure with the browser cache on

The shop saves the finished styles and scripts of each page type. It ignores the saved files and builds them again when the browser sends `Cache-Control: no-cache`.[^1] Browsers usually send that on a forced reload.[^2] Such a test is slower than a customer's normal visit. If you test with **Disable cache** ticked in the developer tools, look at the request headers of the page: with `no-cache` there, you are measuring a rebuild.

For a fair figure, open the page once, then test in a new private window with that box unticked. Compare with [field data](doc:concepts/web-performance/lcp) before you blame the server.

### The first banner is lazy-loaded

Every banner image gets `loading="lazy"`, including the one at the top of the home page. The setting **Lazy load images** does not control this. It adds a second kind of delay, in which a script swaps a placeholder for the picture.[^3] For the main banner that is the wrong way round, because the browser [finds out late](doc:concepts/web-performance/lazy-loading) that it needs the image.

In the theme designer, with **Expert** mode on, open the settings of the banner box:[^4]

1. Set **Preload** to **Yes** on the banner at the top, and only there. It tells the browser in `<head>` to fetch the first banner.[^3][^5]
2. Leave **Lazy load images** at **No** for that box.
3. If the banner has separate pictures for phones, look at the Network panel on a narrow screen. Preload names the main picture only, so a phone may load both.

To remove the attribute itself, a developer has to change `Banner.php`, and an update can overwrite that.

### A setting left over from development

In the settings of each theme, visible in **Expert** mode, **Minimize javascript** should be **Yes**.[^6] On **No**, the shop builds the scripts again for every page view, and the address of the script file changes every second, so no browser can reuse it.[^1]

### Images

The shop serves a WebP version of a picture if one exists, and only to browsers that call themselves Chrome or Firefox. Safari gets the original. It can make WebP files only when PHP on the server supports them.[^7] If you see no `.webp` addresses in Chrome, ask your host for WebP support in the GD extension.

The sizes made for products are set in **Settings → Image Settings**.[^5] Make them match the width at which your theme shows them.

## osCommerce 2.3

Three things are off in a new installation, all under **Configuration**:[^8]

- **GZip Compression → Enable GZip Compression.** Turn it on, unless the web server compresses pages already.
- **Cache → Use Cache.** It keeps parts such as the category box.[^10] Check first that the cache directory exists and can be written to.
- **Logging → Store Page Parse Time** and **Store Database Queries.** Turn them on for an hour to find slow pages and the queries behind them, then off again, because the log grows with every visit.

The product page prints the uploaded picture itself, not a smaller copy.[^9] A photo straight from a camera is sent to every visitor at full size, so [resize pictures](doc:concepts/web-performance/image-optimization) before you upload them.
