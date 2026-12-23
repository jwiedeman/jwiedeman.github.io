---
title: Slow loading (LCP)
summary: "PrestaShop builds every page on the server, and the Classic theme loads its main images late. Fix the settings first, then the image, then the modules."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/config/smarty.config.inc.php
    quotes:
      - '$smarty->caching = Smarty::CACHING_OFF;'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/Tools.php
    quotes:
      - '$smarty->force_compile = false; $smarty->caching = (int) $level; $smarty->cache_lifetime = 31536000; // 1 Year'
      - 'ExpiresByType image/webp \"access plus 1 month\"'
      - 'ExpiresByType text/css \"access plus 1 week\"'
  - url: https://devdocs.prestashop-project.org/9/scale/optimizations/
    quotes:
      - 'Enable the Smarty cache'
      - 'Do not enable the Cache from the "Cache" section if you have MySQL (<8) / MariaDB on the same machine'
      - 'Run your shop in production mode by setting _PS_MODE_DEV_ to false.'
      - 'Some modules can slow your shop down especially if they are hooked on critical Front Office pages.'
      - 'hooked or enabled on too much pages'
      - 'OPCache will not only store your PHP files in memory'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/AdvancedParameters/Performance/SmartyType.php
    quotes:
      - '''Never recompile template files'' => 0,'
      - '''Recompile templates if the files have been updated'' => 1,'
      - '''Force compilation'' => 2,'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/AdvancedParameters/Performance/CombineCompressCacheType.php
    quotes:
      - 'Smart cache for CSS'
      - 'Smart cache for JavaScript'
      - 'Apache optimization'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/AdvancedParameters/Performance/DebugModeType.php
    quotes:
      - 'Debug profiling will display performance-related information under each page'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/templates/catalog/_partials/product-cover-thumbnails.tpl
    quotes:
      - 'loading="lazy" width="{$product.default_image.bySize.large_default.width}"'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/templates/catalog/_partials/miniatures/product.tpl
    quotes:
      - 'loading="lazy"'
      - 'width="{$product.cover.bySize.home_default.width}"'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/modules/ps_imageslider/views/templates/hook/slider.tpl
    quotes:
      - 'loading="lazy" width="1110" height="340"'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/catalog/_partials/product-cover-thumbnails.tpl
    quotes:
      - '{if $smarty.foreach.productImages.first} fetchpriority="high"'
      - '<div class="carousel-item{if $image.id_image == $product.default_image.id_image} active{/if}">'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/catalog/_partials/products.tpl
    quotes:
      - 'products=$listing.products eager_images=4'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/modules/ps_imageslider/views/templates/hook/slider.tpl
    quotes:
      - '{if $slide@first}fetchpriority="high"{else}loading="lazy"{/if}'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image, as that will always lead to unnecessary resource load delay'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/configuration.xml
    quotes:
      - '<configuration id="PS_IMAGE_FORMAT" name="PS_IMAGE_FORMAT"> <value>jpg</value>'
      - '<configuration id="PS_SMARTY_FORCE_COMPILE" name="PS_SMARTY_FORCE_COMPILE"> <value>1</value>'
      - '<configuration id="PS_SMARTY_CACHE" name="PS_SMARTY_CACHE"> <value>1</value>'
      - '<configuration id="PS_CSS_THEME_CACHE" name="PS_CSS_THEME_CACHE"> <value>1</value>'
      - '<configuration id="PS_JS_THEME_CACHE" name="PS_JS_THEME_CACHE"> <value>1</value>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Improve/Design/ImageSettings/ImageSettingsType.php
    quotes:
      - 'AVIF is disabled because it\''s not supported on your server'
      - 'Choose which image formats you want to be generated.'
      - 'because it can easily double the size of your shop'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Resources/views/Admin/Improve/Design/ImageSettings/form-settings.html.twig
    quotes:
      - '{{ ''Images generation options''|trans({}, ''Admin.Design.Feature'') }}'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Resources/views/Admin/Improve/Design/ImageSettings/form-regenerate-thumbnails.html.twig
    quotes:
      - '>{{ ''Regenerate thumbnails''|trans({}, ''Admin.Actions'') }}</button>'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Adapter/Image/ImageRetriever.php
    quotes:
      - '// Check if the thumbnail exists and generate it if needed'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/Hook.php
    quotes:
      - '// The merchant can exclude certain hooks from certain controllers'
  - url: https://build.prestashop-project.org/news/2026/prestashop-9-1-0-available/
    quotes:
      - 'Hummingbird replaces Classic as the theme every new PrestaShop 9.1 installation ships with.'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. In PrestaShop, a poor score has two usual causes: the server is slow to build the page, or the theme loads the main image late. Check which one before you change anything. If the time to first byte is high, start with the server.

Details here are from PrestaShop 9.2.2, Hummingbird 2.1.3 and Classic 3.1.2.

## The server builds every page

**The core has no full-page cache.** Smarty's cache is off for pages[^1] and is turned on only while a module draws a block that supports it.[^2] So each visit runs PHP and database queries. Hosting speed and module quality matter more here than on a platform that serves stored pages.

Check these in **Advanced Parameters > Performance**:

| Setting | Use |
|---|---|
| Debug mode | Off [^3] |
| Template compilation | Never recompile, or recompile when files change. Not **Force compilation**.[^4] |
| Cache (Smarty) | On [^3] |
| Smart cache for CSS and for JavaScript | On [^5] |
| Apache optimization | On if the server runs Apache. It sets browser caching to a month for images and a week for CSS and scripts.[^2][^5] |

A new shop already has sensible values: caches on, and templates recompiled only when changed.[^14] A slow shop often has one left over from development. The separate **Caching** section, for Memcached and similar, is not a quick win. PrestaShop advises against it when MariaDB, or MySQL before version 8, runs on the same machine.[^3]

At the host, make sure that OPcache is on. It keeps compiled PHP in memory.[^3]

## Find the slow module

On a **test copy**, turn on **Debug profiler** on the same page. It prints timing information under each page.[^6] Look for the modules and hooks that take the most time.

Then remove what you do not use. For a module that is needed on some pages only, add the other pages as [exceptions](doc:prestashop/troubleshoot/events-not-firing#the-module-is-switched-off-without-an-error) in **Design > Positions**.[^19] PrestaShop's own tuning guide tells you to look for modules that are enabled on too many pages.[^3]

## The main image loads late

An image that is the largest thing on the screen should never be lazy-loaded.[^13] What the official themes do:

| Page | Classic | Hummingbird |
|---|---|---|
| Product | Main image is lazy [^7] | First image has high priority, the others are lazy [^10] |
| Category | All product images are lazy [^8] | First 4 load at once [^11] |
| Home page slider | Every slide is lazy [^9] | First slide has high priority [^12] |

**In Classic, change this in a child theme.** For the product page, copy `templates/catalog/_partials/product-cover-thumbnails.tpl` and replace `loading="lazy"` with `fetchpriority="high"` on the main image only. For the slider, copy `modules/ps_imageslider/views/templates/hook/slider.tpl` and do the same for the first slide only.

**In Hummingbird, check the order of product images.** The gallery gives priority to the first image in the list, but opens on the product's default image.[^10] If the cover is not first, the image people see is lazy. Drag the cover to the first position in the product's images.

Classic was the default theme until 9.1.[^20] Bought themes are often built on it, so look for the same attribute there.

## Images are too heavy

A new shop makes JPEG thumbnails only.[^14] In **Design > Image Settings**, under **Images generation options**,[^16] add WebP or AVIF next to the base format and save. Then click **Regenerate thumbnails**.[^17] If you skip that, PrestaShop makes each missing file the first time a page needs it,[^18] which slows that visit. Choose one modern format. PrestaShop warns that enabling all of them can easily double the size of the shop.[^15] AVIF can be chosen only if the server supports it.[^15]

The slider does not use these settings. It shows the file as you uploaded it, so resize and compress slides before you upload them. [Image optimization](doc:concepts/web-performance/image-optimization) covers sizes and quality.
