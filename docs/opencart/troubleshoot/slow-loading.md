---
title: "Slow loading (LCP)"
summary: "Turn off the category product counts first. Then deal with the missing page cache, blocking files in the header and images that are never converted."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/menu.php
    quotes:
      - "$this->config->get('config_product_count') ? ' (' . $this->model_catalog_product->getTotalProducts($filter_data) . ')' : ''"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/install/opencart.sql
    quotes:
      - "(0, 'config', 'config_product_count', '1', 0)"
      - "(0, 'config', 'config_compression', '0', 0)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(0, 'config', 'config_product_count', '1', 0)"
      - "(0, 'config', 'config_compression', '0', 0)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/setting/setting.php
    quotes:
      - "Be warned, this will cause an extreme performance hit for stores with a lot of subcategories!"
      - "$_['entry_compression'] = 'Output Compression Level';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/model/catalog/product.php
    quotes:
      - "$this->cache->set('product.' . $key, $product_data);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/config/default.php
    quotes:
      - "defined('CACHE_ENGINE') ? CACHE_ENGINE : 'file'; // apcu, file, mem, memcached or redis"
      - "$_['cache_expire'] = 3600;"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/cache/redis.php
    quotes:
      - "defined('CACHE_HOSTNAME') ? CACHE_HOSTNAME : '127.0.0.1';"
      - "$this->redis->get(CACHE_PREFIX . $key);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/config/default.php
    quotes:
      - "$_['cache_engine'] = 'file'; // apc, file, mem, memcached or apcu"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cache/redis.php
    quotes:
      - "$this->cache->pconnect(CACHE_HOSTNAME, CACHE_PORT);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/response.php
    quotes:
      - "if (!extension_loaded('zlib') || ini_get('zlib.output_compression')) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/common/header.twig
    quotes:
      - "<script src=\"catalog/view/javascript/bootstrap/js/bootstrap.min.js\" type=\"text/javascript\"></script>"
      - "//fonts.googleapis.com/css?family=Open+Sans:400,400i,300,700"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/common/header.twig
    quotes:
      - "<script src=\"{{ jquery }}\" type=\"text/javascript\"></script> <link href=\"{{ bootstrap }}\" type=\"text/css\" rel=\"stylesheet\" media=\"screen\"/> <link href=\"{{ icons }}\" rel=\"stylesheet\" type=\"text/css\"/>"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/product/product.php
    quotes:
      - "moment/moment.min.js'); $this->document->addScript('catalog/view/javascript/jquery/datetimepicker/moment/moment-with-locales.min.js');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/product.twig
    quotes:
      - "$('#form-product').on('submit', function(e) {"
      - "<img src=\"{{ thumb }}\" title=\"{{ heading_title }}\" alt=\"{{ heading_title }}\" class=\"img-thumbnail mb-3\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/header.php
    quotes:
      - "// Hard coding css, so they can be replaced via the event's system. $data['bootstrap'] = 'catalog/view/stylesheet/bootstrap.css';"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/model/tool/image.php
    quotes:
      - "'x' . (int)$height . '.' . $extension;"
      - "IMAGETYPE_WEBP"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/model/tool/image.php
    quotes:
      - "'x' . (int)$height . '.' . $extension;"
      - "if (!is_file(DIR_IMAGE . $image_new) || (filemtime(DIR_IMAGE . $image_old) > filemtime(DIR_IMAGE . $image_new))) {"
      - "IMAGETYPE_WEBP"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/common/filemanager.php
    quotes:
      - "'image/webp'"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/filemanager.php
    quotes:
      - "'image/webp',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/thumb.twig
    quotes:
      - "<img src=\"{{ thumb }}\" alt=\"{{ name }}\" title=\"{{ name }}\" class=\"img-fluid\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/cli_install.php
    quotes:
      - "define('CACHE_ENGINE', 'file'); // apc, file, mem, memcached or redis"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. Below is what OpenCart 3.0.5.1 and 4.1.0.4 add to it, in the order worth checking.

## Turn off category product counts

The setting **Category Product Count** puts a number such as "Laptops (12)" next to each subcategory in the menu. To do so, the store counts products for every subcategory in the header, on every page.[^1] It is on in a new store, in both versions,[^2][^3] although the help text next to it warns of "an extreme performance hit" for stores with many subcategories.[^4]

Go to **System → Settings**, edit your store, open the **Option** tab and turn it off. Compare the server's response time before and after. On a store with a large menu this is often the cheapest gain there is.

## There is no page cache

We found nothing in either version that stores finished pages. The built-in cache holds pieces of data, such as product lists,[^5] for an hour by default.[^6] Each page is therefore built by PHP each time, and [the server's response](doc:concepts/web-performance/ttfb) decides much of your loading time.

- **Move the data cache out of files.** Version 4 reads `CACHE_ENGINE` from `config.php` and supports Redis, Memcached and APCu.[^6] For Redis, also define `CACHE_PREFIX`, because the code uses it without a default.[^7] Version 3 has the setting in `system/config/default.php`,[^8] a core file, so repeat the change after each update. Its Redis driver also needs `CACHE_HOSTNAME`, `CACHE_PORT` and `CACHE_PREFIX`.[^9]
- **Add a page cache with care.** An extension or a cache at the host can store whole pages, but the header contains the visitor's cart, currency and login state. Test with two browsers that one visitor never sees the other's cart.

```php
// config.php and admin/config.php, version 4
define('CACHE_ENGINE', 'redis');
define('CACHE_HOSTNAME', '127.0.0.1');
define('CACHE_PORT', 6379);
define('CACHE_PREFIX', 'mystore_');
```

A store installed from the command line already has a `CACHE_ENGINE` line in both files.[^21] Change that line, because PHP ignores a second definition of the same constant.

## Compression is off

**Output Compression Level** in the **Server** tab[^4] starts at 0, which means off.[^2][^3] Many hosts compress pages already. Look for `content-encoding` in the response headers, and only if it is missing set a level such as 4. The setting covers the HTML that PHP produces, not the CSS and script files, which the web server has to compress. It does nothing if PHP's own `zlib.output_compression` is on.[^10]

## Everything in the header blocks the first paint

Both themes load jQuery, Bootstrap, an icon font and the theme's CSS as ordinary files in the head.[^11][^12] Version 3 adds a font stylesheet from Google.[^11] Version 3 also loads the date library `moment` twice on each product page, once with and once without translations.[^13]

**Do not simply defer jQuery.** The templates contain inline scripts that use it as soon as they are read,[^14] and the add-to-cart button stops working. Safer steps:

- Version 4 links the full `bootstrap.css`. The address is set in the header controller so that an event can replace it,[^15] for example with a minified copy.
- In version 3, remove the Google font line from the header template if you can live with a system font.
- Check what each extension adds. Many load their files on every page.

## Images

The main image is usually the largest element on a product page. The default templates print it like any other, with no priority and no smaller version for phones.[^14]

- **Upload WebP.** OpenCart makes the sizes it needs but keeps the format of the original,[^16][^17] so a PNG photo stays a heavy PNG. Both versions accept WebP uploads.[^18][^19]
- **Give the main image priority.** Add `fetchpriority="high"` to it in the `product/product` template.
- **Load the rest later.** Product lists have no `loading` attribute.[^20] Adding `loading="lazy"` to `product/thumb` in version 4 helps long category pages. It covers the first row too, so check that LCP on category pages does not get worse.
- **Expect a slow first visit after clearing the image cache.** A resized copy is made when a page first asks for it,[^17] so the first visitor to each page waits. Open the main categories yourself after such a change.

Set the sizes at the same time as you [fix layout shift](doc:opencart/troubleshoot/layout-shift#images-have-no-width-and-height), since it is the same line of the template.
