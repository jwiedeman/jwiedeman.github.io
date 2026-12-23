---
title: Slow loading (LCP)
summary: What slows the largest element on Shopware 6 pages, from lazy-loaded banners and listing images to visitors who bypass the HTTP cache.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/element/cms-element-image.html.twig
    quotes:
      - "{% set attributes = attributes|merge({ fetchpriority: 'high' }) %} {% else %} {% set attributes = attributes|merge({ loading: 'lazy' }) %}"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-cms/snippet/en.json
    quotes:
      - '"fetchPriorityHigh": "Fetch priority high"'
      - 'Activate this option if the image is the first one on the page.'
      - '"useFetchPriorityOnFirstItem": "Load first image with higher priority"'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/CHANGELOG.md
    quotes:
      - 'changelog/release-6-7-4-0/2025-10-17-add-possibility-to-set-fetchpriority-high-on-cms-image-elements.md'
      - 'changelog/release-6-7-2-0/2025-08-03-add-fetchpriority-attribute-to-first-image-slider-item.md'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-cms/elements/image-gallery/index.ts
    quotes:
      - "useFetchPriorityOnFirstItem: { source: 'static', value: false, },"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/component/product/card/box-standard.html.twig
    quotes:
      - "alt: (cover.translated.alt ?: name), loading: 'lazy'"
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/performance/performance-tweaks.md
    quotes:
      - 'By default, Shopware can no longer deliver complete pages from a cache for a logged-in customer or if products are in the shopping cart.'
      - 'if the project does not require such functionality, pages can also be cached'
      - '`Settings > Products > Load reduced product data in listings`'
      - 'only enable it if your theme and extensions do not require additional product data in listings'
      - 'Supported since Shopware `6.7.12.0`. New installations have this setting enabled by default; existing shops continue loading full product data in listings until they opt in.'
      - 'make sure `opcache.max_accelerated_files` is set to `20000` or higher'
      - 'this is a must-have since MySQL simply does not cope well above a certain assortment size'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Resources/config/packages/feature.yaml
    quotes:
      - 'Remove cache states and cache pages for logged in customers or when the cart is filled by default'
      - '- name: CACHE_REWORK default: false major: v6.8.0.0'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Adapter/Cache/Http/HttpCacheKeyGenerator.php
    quotes:
      - 'if (\in_array($key, $this->ignoredParameters, true)) { unset($params[$key]);'
      - '$params = http_build_query($params);'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Resources/config/packages/shopware.yaml
    quotes:
      - 'ignored_url_parameters:'
      - "- 'utm_source'"
      - "- 'gclid' - 'srsltid'"
      - "- 'fbclid' # Facebook"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Content/Media/Thumbnail/Processor/GdImageThumbnailProcessor.php
    quotes:
      - "case 'image/webp':"
      - 'imagewebp($thumbnail, null, $quality);'
      - "case 'image/jpeg':"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - 'The `media:generate-thumbnails` command now accepts a `--force` (`-f`) option that regenerates thumbnails for all configured sizes even when a thumbnail already exists'
      - 'browsers and CDNs may keep serving the previously cached files until their cache expires'
  - url: https://github.com/shopware/docs/blob/main/guides/hosting/infrastructure/message-queue.md
    quotes:
      - 'With multiple users logged into the Administration, this can lead to a high CPU load and interfere with the smooth execution of PHP FPM.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/element/cms-element-image-gallery.html.twig
    quotes:
      - "{% if not loop.first %} {% set attributes = attributes|merge({ loading: 'lazy' }) %}"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-cms/elements/image-slider/index.ts
    quotes:
      - "useFetchPriorityOnFirstItem: { source: 'static', value: false, },"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/utilities/thumbnail.html.twig
    quotes:
      - "{% if attributes.loading is not defined %} {% set attributes = attributes|merge({ loading: 'eager' }) %}"
order: 3
---

The general method is under [Largest Contentful Paint](doc:concepts/web-performance/lcp). First find out which half is slow. If the HTML itself arrives late, read [the server section](#the-html-arrives-late). If it arrives quickly and the main picture is late, start here.

## The banner is loaded lazily

Check this first, because one switch fixes it. Every image element in Shopping Experiences is loaded lazily unless you say otherwise,[^1] so the browser puts off the one picture that matters most.

- **Image element:** open its settings and turn on **Fetch priority high**.[^2] Shopware then drops the lazy loading.[^1] The option exists from 6.7.4.0.[^3]
- **Image slider and gallery:** turn on **Load first image with higher priority**,[^2] available from 6.7.2.0.[^3] It is off by default.[^4][^14] The first image is not lazy in either element, so the gain is smaller.[^13][^15]

Use the option for one image per layout, the first on the page. On older versions, the attribute has to be changed in a template override.

## Category pages without a banner

Here the largest element is usually a product picture, and the standard product box loads all of them lazily, even in the first row.[^5] There is no setting for it. A theme can override `component/product/card/box-standard.html.twig` and leave out `loading: 'lazy'` for the first few products.

## Image files

Shopware's thumbnails keep the format of the uploaded file. A JPEG gives JPEG thumbnails, and WebP gives WebP.[^10] Nothing is converted, so upload WebP if you want WebP.

After changing the thumbnail sizes or quality of a media folder, run `bin/console media:generate-thumbnails --force` (6.7.14.0 and later). The file addresses stay the same, so browsers and a CDN may show the old files until their caches expire.[^11]

## The HTML arrives late

**Measure as a visitor with a full cart, too.** In 6.7, Shopware does not serve complete pages from its cache to customers who are logged in or have something in the cart.[^6] An empty-cart test looks fast while the buyers wait. If no content depends on the customer or cart, you can [switch this off](https://developer.shopware.com/docs/guides/hosting/performance/performance-tweaks.html#logged-in-cart-filled).[^6] Version 6.8 will cache those pages by default, and the experimental `CACHE_REWORK` flag turns that on early.[^7]

**Look at campaign links.** Each different address gets its own cache entry, except for a list of ignored parameters.[^8] The list covers common ones such as `utm_source`, `gclid` and `fbclid`.[^9] A parameter of your own, such as a newsletter ID, makes every click a slow first visit. Add it to `shopware.http_cache.ignored_url_parameters`.

**Lighten the listings.** **Load reduced product data in listings**, in the product settings, avoids loading full product descriptions. It arrived in 6.7.12.0 and is on by default only in new installations. Check your theme and extensions first, since they may need the missing data.[^6]

**Check the server.** Set `opcache.max_accelerated_files` to at least 20000. Use Elasticsearch or OpenSearch for a large catalog.[^6] Take background jobs out of the admin as well, because every open admin window can [add load](doc:shopware/troubleshoot/common-problems#changes-appear-late-or-background-jobs-do-not-run).[^12]
