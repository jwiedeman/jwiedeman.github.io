---
title: Slow loading (LCP)
summary: Check whether Miva's page cache is doing its job, then which images are resized, then slow templates and tags.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/release-notes/miva10/miva-10-01-feature-list/
    quotes:
      - 'Allows for full page HTML caching'
      - 'Global and page level cache settings for complete control'
      - 'Ability to determine what gets included or excluded from cache key (parameters, cookies or headers)'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-06-00-feature-list/
    quotes:
      - 'is now registered as default parameter to ignore when Redis Caching is enabled'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-13-04-feature-list/
    quotes:
      - 'Allow Wildcard Cache Parameters'
  - url: https://docs.miva.com/release-notes/miva26/miva-26-02-00-feature-list/
    quotes:
      - 'Product and category edits invalidate only the affected cached content'
  - url: https://docs.miva.com/release-notes/miva26/miva-26-03-00-feature-list/
    quotes:
      - 'PageBuilder now automatically converts images to an optimized web format and dynamically creates resized versions for supported Flex Components as needed.'
      - 'merchants can choose from JPEG, GIF, PNG, WebP, or AVIF'
  - url: https://docs.miva.com/developer/developer-resources/page-builder-flex-component/responsive-images/
    quotes:
      - 'mmx-hero-slider'
      - 'Merchants don''t configure anything new.'
      - 'Images are never upscaled.'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=commonly-used-items
    quotes:
      - 'Product Display Layout Image Machine Section'
      - 'This means the page takes longer to load, but there is a faster response time when the customer clicks on one of the Additional Images.'
  - url: https://docs.miva.com/developer/miva-master-class/optimized-miva-code/
    quotes:
      - 'Static or semi-static pages (like category, product, or content pages) can be cached fully in Redis'
      - 'Invalidate or bypass cache for personalized content'
      - 'mvprof is Miva''s profiling tool to log execution time of templates, functions, and includes'
      - 'Logging is enabled by modifying the mvconf file'
      - 'Don''t leave profiling enabled in production for long periods'
      - 'diagtool can capture HTTP requests made from the Miva engine'
  - url: https://docs.miva.com/developer/developer-training/template-language/best-practices-examples/performance-optimization/
    quotes:
      - 'Prefer cached functions to reduce redundant database lookups and optimize performance.'
      - 'Product_Load_Code_Cached( l.product_code, l.product )'
  - url: https://raw.githubusercontent.com/mivaecommerce/miva-merchant-lsk/HEAD/features/tui/mmlsk-tui_mgr.mv
    quotes:
      - "miva_output_header( 'X-Miva-Cache', 'hit ' $ l.cache_key )"
      - "miva_output_header( 'X-Miva-Cache', 'miss ' $ l.cache_key )"
      - "miva_output_header( 'X-Miva-Cache', 'fail basket-not-empty' )"
      - "miva_output_header( 'X-Miva-Cache', 'off branch-preview' )"
      - 'Iterate through parameters, adding values onto cache key if parameter passes all checks'
      - 'Iterate through configured store request headers, adding values onto cache key'
      - "l.store_cookie_setting:mode EQ 'key'"
  - url: https://raw.githubusercontent.com/mivaecommerce/miva-merchant-lsk/HEAD/lib/util_public.mv
    quotes:
      - "( '*' EIN l.name ) EQ l.name_length"
  - url: https://docs.miva.com/developer/developer-training/working-with-theme-components/images/
    quotes:
      - 'Miva will automatically resize them to any specifications you need.'
order: 3
---

Start by finding which half is slow. If the first byte takes long, the problem is the page cache or the template. If the HTML arrives quickly and the main image is late, look at images and scripts. [Largest Contentful Paint](doc:concepts/web-performance/lcp) shows how to split the time.

## Is the page cached?

Miva has had its own full page cache, built on Redis, since version 10.01. There are settings for the whole store and for single pages.[^1] Category, product and content pages suit it. Anything personal, such as a basket or customer pricing, must bypass it.[^8]

Look at the `X-Miva-Cache` response header. Miva's published source code shows what it can say:[^10]

| Header starts with | Meaning |
|---|---|
| `hit` | Served from the cache |
| `miss` | Built now and stored for the next visitor |
| `off` | Caching is switched off by a store or page setting, by a parameter, cookie or header rule, or because you are previewing a branch |
| `fail` | The page could not be cached for this visitor, for example `basket-not-empty` |

So test in a private window with an empty basket, on the live store, not on a branch preview. Load a category page twice: the second load should be a `hit`. Then repeat with `?utm_source=test` added.

If you see too many misses, check what makes each copy unique. Every address parameter is part of the key unless a rule ignores it, while cookies and headers count only if a rule adds them.[^10]

- Google's `gclid` is ignored by default since version 10.06.[^2] Check that the parameters your email and ad tools add are ignored too.
- Version 10.13.04 added wildcards for cache parameters.[^3] The asterisk goes at the end of the name,[^11] so `utm_*` covers the whole family.
- Since version 26.02, an edit to a product or category clears only the cached pages it affects.[^4]

Do not ignore a parameter that changes what the page shows, such as a sort order or page number.

## Images

What Miva does for you depends on the version and on how the page is built.

- **Page Builder on version 26.03 or later:** images in supported components are converted to a web format and resized as needed. You can choose the format, including WebP and AVIF.[^5] Miva's own hero, slider and banner components, among others, offer the browser several sizes with nothing to set up.[^6]
- **ReadyTheme images:** Miva can resize these to a size you set.[^12]
- **Older versions and custom components:** do not assume any of this. Look at the hero image in the browser's network panel. If it is far wider than the screen, upload a smaller file. [Image optimization](doc:concepts/web-performance/image-optimization) covers sizes and formats.

A small upload stays small, because Page Builder never enlarges an image.[^6]

On older product pages, edit the `PROD` page and find **Preload Images** in the Product Display Layout Image Machine section. It loads every additional image with the page, which Miva says makes the page take longer. Turn it off unless shoppers really do click through the gallery.[^7]

## Templates

When uncached pages are slow, find the template code responsible before you change anything.[^8]

- `mvprof` logs how long templates and functions take. It is turned on in the `mvconf` file, so you may need Miva's help. Turn it off afterwards, because it slows the store and can expose data.
- `diagtool` records calls that Miva makes to other services, such as shipping rates.

One common fix is to use the cached version of a function inside loops. Miva recommends `Product_Load_Code_Cached` over `Product_Load_Code`, for example.[^9]

## Tags

Tags compete with the page for the browser's time. [Google Tag Manager on Miva](doc:miva/with/google-tag-manager#test-a-page-without-tags) describes a switch that loads a page without them, which shows what they cost. Assign a script to the pages that need it instead of making it Global. See [Add scripts and tags](doc:miva/setup/add-scripts).
