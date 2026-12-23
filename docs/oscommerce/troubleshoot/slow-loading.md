---
title: Slow loading and layout shift
summary: "osCommerce 4 lazy-loads the main banner whatever you choose and prints product images without dimensions. In 2.3, compression and caching start switched off."
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/Info.php
    quotes:
      - if (is_file($filePath . $cssFile) && !self::isAdmin() && @$_SERVER['HTTP_CACHE_CONTROL'] != 'no-cache') {
      - |-
        if (self::themeSetting('dev_mode')) {
                    $filePath .= date("U");
      - "@$_SERVER['HTTP_CACHE_CONTROL'] != 'no-cache' && !self::themeSetting('dev_mode')) {"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control
    quotes:
      - Browsers usually add no-cache to requests when users are force reloading a page.
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/boxes/Banner.php
    quotes:
      - $attributes['loading'] = 'lazy';
      - if (@$this->settings[0]['preload']) {
      - "'rel' => 'preload', 'href' => $banners[0]['banners_image_url'], 'as' => 'image'"
      - if (!$dontUseWebp) {
      - "padding-top: ' . $heightPer . '%;"
      - $heightPer = 100;
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/design/boxes/views/banner.tpl
    quotes:
      - speed optimisation LCP
      - "{if $settings.designer_mode == 'expert'}"
      - "{$smarty.const.LAZY_LOAD_IMAGES}:"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - TEXT_PRELOAD','admin/main','Preload'
      - LAZY_LOAD_IMAGES','admin/main','Lazy load images'
      - BOX_IMAGE_SETTINGS','admin/main','Image Settings'
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/themes/basic/design/settings.tpl
    quotes:
      - Minimize javascript
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/classes/Images.php
    quotes:
      - if (!function_exists('imagewebp')) return false;
      - if (is_file($path . rawurldecode($webpName))) {
      - stripos($_SERVER['HTTP_USER_AGENT'], 'Chrome') === false && stripos($_SERVER['HTTP_USER_AGENT'], 'Firefox') === false
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/product/images.tpl
    quotes:
      - |-
        class="main-image"
                            {if $srcset}srcset="{$srcset}"{/if}
                            {if $sizes}sizes="{$sizes}"{/if}
                    >
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/listing-product/element/image.tpl
    quotes:
      - |-
        title="{str_replace('"', '″', strip_tags($product.image_title))}"
                >
      - "{if $settings[0].lazy_load}src=\"{Info::themeSetting('na_product', 'hide')}\""
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/layouts/main.tpl
    quotes:
      - <link rel="stylesheet" href="{Info::themeFile('/css/style.css')}"/>
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/tagmanger.php
    quotes:
      - document.getElementById('cookie-consent-banner').style.display = 'block';
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/install/oscommerce.sql
    quotes:
      - "'GZIP_COMPRESSION', 'false'"
      - "'USE_CACHE', 'false'"
      - "'STORE_PAGE_PARSE_TIME', 'false'"
      - "'STORE_DB_TRANSACTIONS', 'false'"
      - VALUES ('10', 'Logging'
      - VALUES ('11', 'Cache'
      - VALUES ('14', 'GZip Compression'
      - ('Calculate Image Size', 'CONFIG_CALCULATE_IMAGE_SIZE', 'true'
      - VALUES ('4', 'Images'
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/modules/boxes/bm_categories.php
    quotes:
      - if ((USE_CACHE == 'true') && empty($SID)) {
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/product_info.php
    quotes:
      - tep_image(DIR_WS_IMAGES . $product_info['products_image'], addslashes($product_info['products_name']))
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/functions/html_output.php
    quotes:
      - if ( (CONFIG_CALCULATE_IMAGE_SIZE == 'true') && (empty($width) || empty($height)) ) {
      - if ($image_size = @getimagesize($src)) {
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) and [Cumulative Layout Shift](doc:concepts/web-performance/cls) explain the measures and the general fixes. This page has what is particular to osCommerce, read in the code of 4.14 and 2.3.4.1.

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

### Product images have no size

The basic theme prints the main product picture[^8] and the pictures in product lists[^9] without `width` and `height`. Unless your theme's styles set a height, the text below jumps when a picture arrives.

Reserve the space in the theme's CSS. If all your pictures are square, this is enough. Adjust the ratio to your own, and test it, since we have not run it in a shop:

```css
.main-image-box .main-image {
  aspect-ratio: 1 / 1;
  width: 100%;
  height: auto;
  object-fit: contain;
}
```

For lists, use the same rules on the image class your theme uses. With lazy loading on, a list shows the theme's placeholder picture first.[^9] Give that placeholder the same proportions as your product pictures, or the swap itself causes a shift.

### Other things that move the page

- **Banners** are usually fine, because the shop measures them and reserves the height. If it cannot read the file, it reserves a square instead,[^3] which leaves a large gap. When you see one, upload the banner again.
- **Late styles.** The layout loads the theme's `style.css` at the very end of the page,[^10] so its rules can change what the visitor already sees. Put anything that affects size or position in the theme's own styles in the designer, which are printed in `<head>`.
- **The [cookie banner of the Tag Manager module](doc:oscommerce/with/google-tag-manager#the-consent-banner)** is made visible by a script.[^11] Check that it lies over the page in your theme and does not push it down.

## osCommerce 2.3

Three things are off in a new installation, all under **Configuration**:[^12]

- **GZip Compression → Enable GZip Compression.** Turn it on, unless the web server compresses pages already.
- **Cache → Use Cache.** It keeps parts such as the category box.[^13] Check first that the cache directory exists and can be written to.
- **Logging → Store Page Parse Time** and **Store Database Queries.** Turn them on for an hour to find slow pages and the queries behind them, then off again, because the log grows with every visit.

The product page prints the uploaded picture itself, not a smaller copy.[^14] A photo straight from a camera is sent to every visitor at full size, so [resize pictures](doc:concepts/web-performance/image-optimization) before you upload them.

Keep **Configuration → Images → Calculate Image Size** on, as it is in a new shop.[^12] The shop then reads each picture and prints its width and height.[^15] Shops sometimes turn it off to save time on the server, and get layout shift in return. Pictures placed by hand in descriptions, and those printed by add-ons that do not use the shop's `tep_image()` function, get no size. Add `width` and `height` there yourself.
