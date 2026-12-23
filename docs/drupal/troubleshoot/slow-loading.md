---
title: Slow loading (LCP)
summary: "Drupal loads image fields lazily and at full size until you change it, and visits from ad links miss its page cache."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/image/src/Plugin/Field/FieldFormatter/ImageFormatter.php
    quotes:
      - '''image_style'' => '''', ''image_link'' => '''', ''image_loading'' => [ ''attribute'' => ''lazy'', ],'
      - '''#title'' => $this->t(''Image loading attribute''),'
      - '''#empty_option'' => $this->t(''None (original image)''),'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image, as that will always lead to unnecessary resource load delay'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/image/config/install/image.style.large.yml
    quotes:
      - 'width: 480 height: 480 upscale: false'
      - 'id: image_convert_avif'
      - 'extension: webp'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/recipes/standard_responsive_images/recipe.yml
    quotes:
      - 'Provides basic responsive images and accompanying image styles.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/filter/src/Plugin/Filter/FilterImageLazyLoad.php
    quotes:
      - '//img[not(@loading="eager") and @width and @height]'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/filter.format.basic_html.yml
    quotes:
      - '<img src alt data-entity-uuid data-entity-type height width data-caption data-align>'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/image/src/Controller/ImageStyleDownloadController.php
    quotes:
      - 'Don''t start generating the image if the derivative already exists'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/standard.info.yml
    quotes:
      - '- page_cache - dynamic_page_cache - big_pipe'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/page_cache/src/StackMiddleware/PageCache.php
    quotes:
      - 'const HEADER = ''X-Drupal-Cache'';'
      - '$request->getSchemeAndHttpHost() . $request->getRequestUri(),'
      - 'Because of this, page cache ignores max age.'
      - '$response->headers->set(static::HEADER, ''UNCACHEABLE (request policy)'');'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/PageCache/RequestPolicy/NoSessionOpen.php
    quotes:
      - 'A policy allowing delivery of cached pages when there is no session open.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/dynamic_page_cache/src/EventSubscriber/DynamicPageCacheSubscriber.php
    quotes:
      - 'const HEADER = ''X-Drupal-Dynamic-Cache'';'
      - '''UNCACHEABLE (poor cacheability)'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/config/install/system.performance.yml
    quotes:
      - 'cache: page: max_age: 0'
      - 'css: preprocess: true'
      - 'js: preprocess: true'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/EventSubscriber/FinishResponseSubscriber.php
    quotes:
      - '$response->headers->set(''Cache-Control'', ''no-cache, must-revalidate'');'
      - '$response->headers->set(''Cache-Control'', ''public, max-age='' . $max_age);'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/system.links.menu.yml
    quotes:
      - 'title: Performance parent: system.admin_config_development'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/src/Form/PerformanceForm.php
    quotes:
      - '''#title'' => $this->t(''Browser and proxy cache maximum age''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/node/node.links.menu.yml
    quotes:
      - 'title: ''Content types'' parent: system.admin_structure'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/field_ui/src/Plugin/Derivative/FieldUiLocalTask.php
    quotes:
      - '''title'' => $this->t(''Manage display''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/image/config/install/image.style.wide.yml
    quotes:
      - 'label: ''Wide (1090)'''
      - 'width: 1090 height: null'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/responsive_image/src/Plugin/Field/FieldFormatter/ResponsiveImageFormatter.php
    quotes:
      - '''image_loading'' => [ ''attribute'' => ''lazy'', ],'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/ckeditor5/src/Plugin/CKEditor5Plugin/SourceEditing.php
    quotes:
      - '''#title'' => $this->t(''Manually editable HTML tags''),'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what Drupal 12.0.1 does that affects it. Find out first whether the HTML or the main image is late, because the fixes differ.

## The main image is late

**Image fields load lazily by default.** That is right for images far down the page and wrong for the one at the top.[^1] Google's advice is never to lazy-load the largest image.[^2]

1. Go to **Structure > Content types**,[^16] choose the type, and open **Manage display**.[^17]
2. Click the gear next to the image field.
3. Set **Image loading attribute** to **Eager**.
4. In the same place, choose an **Image style**.
5. Save, and repeat for the Teaser display only if its images appear at the top of a page.

Step 4 matters as much as step 3. The starting value is "None (original image)",[^1] so a 6 MB photo from a phone goes to visitors as it is. The styles that come with Drupal also convert to AVIF, or to WebP where the server cannot make AVIF.[^3] They are small, though: **Large** is at most 480 pixels wide.[^3] For a full-width image use **Wide**, at 1,090 pixels,[^18] or make your own.

For different sizes on phones and desktops, use the Responsive Image module. Core has a recipe, Standard Responsive Images, with ready-made styles.[^4] That formatter starts as lazy too.[^19]

**An image at the top of the text is harder to fix.** In the Basic HTML format, Drupal adds lazy loading to images with a known size.[^5] It would respect `loading="eager"`, but the format's list of allowed attributes leaves `loading` out,[^6] so your setting is removed when the page is shown. Put the top image in an image field. Otherwise add `<img loading>` to **Manually editable HTML tags** in the format's editor settings,[^20] and write the attribute in source view. We have not tested this.

The first request for a new size is slow, since Drupal creates the file at that moment.[^7] Test twice before you judge.

## The HTML is late

A standard site has two caches switched on.[^8] The response headers in the browser's Network tab show whether they helped:

| Header | Serves | Values to look for |
|---|---|---|
| `X-Drupal-Cache` [^9] | The whole page, to visitors without a session [^10] | `HIT`, `MISS`, `UNCACHEABLE` |
| `X-Drupal-Dynamic-Cache` [^11] | Most of the page, also to logged-in users | `HIT`, `MISS`, `UNCACHEABLE` |

`UNCACHEABLE (request policy)` on the first header[^9] is normal when you are logged in. If anonymous visitors get it on every page, a module is probably starting a session for them. `UNCACHEABLE (poor cacheability)` on the second[^11] means something on the page changes for each visitor or is marked as never to be stored. Remove blocks one at a time on a test copy to find it.

### Visits from ads miss the page cache

The page cache stores pages by full address, including everything after the question mark.[^9] Ad clicks arrive with a click ID from [Google](doc:google-ads/reference/click-ids) or [Meta](doc:meta-ads/setup/click-ids) in the address, different each time, so Drupal builds each of those pages again, at least in part. **The paid visits are the slow ones**, while your own test of the plain address looks fine. Test with `?gclid=test123` on the end, and change the number each time.

A CDN or proxy that ignores `gclid`, `fbclid` and `utm_` parameters when it looks up a stored page solves this. The browser still sees them, so tracking keeps working.

### The CDN is not storing pages

Until you change a setting, Drupal tells browsers and proxies not to reuse pages without asking.[^12][^13] A CDN that follows the headers then stores images and scripts, but not HTML.

Go to **Configuration > Development > Performance**[^14] and raise **Browser and proxy cache maximum age**.[^15] The price is that a CDN can show an old page for that long after an edit, unless it is purged. Start with a few minutes. The setting does not affect Drupal's own page cache.[^9]

## Scripts and styles

Drupal combines CSS and JavaScript files by default.[^12] If a page loads dozens of small files, someone turned this off while debugging. Both boxes are on the same Performance page. Tags from outside are not combined, and [where a script loads](doc:drupal/setup/add-scripts) decides whether it holds up the page.
