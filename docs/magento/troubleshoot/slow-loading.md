---
title: Slow loading (LCP)
summary: "Check the page cache first: one uncacheable block, or the built-in cache instead of Varnish, slows every page. Then stop lazy-loading the first product images."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.adobe.com/commerce/php/development/cache/page/public-content
    quotes:
      - 'The application disables page caching if at least one non-cacheable block is present in the layout.'
      - 'Using cacheable="false" inside the default.xml file disables caching for all pages on the site.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cache/varnish/config-varnish
    quotes:
      - 'We strongly recommend you use Varnish in production. The built-in full-page caching—to either the file system or database—is much slower than Varnish'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/PageCache/etc/config.xml
    quotes:
      - '<caching_application>1</caching_application>'
      - '<ttl>86400</ttl>'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cache/varnish/use-varnish-cache
    quotes:
      - 'If your Commerce project is deployed on cloud, full-page caching uses Fastly instead of Varnish.'
      - 'In fact, when you clean, flush, or refresh the Commerce cache, Varnish purges as well.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/PageCache/etc/varnish7.vcl
    quotes:
      - '# Remove all marketing get parameters to minimize the cache objects'
      - 'set resp.http.X-Magento-Cache-Debug = "HIT";'
      - 'set resp.http.X-Magento-Cache-Debug = "UNCACHEABLE";'
      - '# Bypass customer, shopping cart, checkout'
      - 'gclid|cx|_kx|ie|cof|siteurl|zanpid|origin|fbclid|mc_[a-z]+|utm_[a-z]+'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/setup/application-modes
    quotes:
      - 'default mode is not optimized for production because of the adverse performance impact of static files.'
      - 'Commerce operates in default mode if no other mode is specified.'
      - 'Some fields, such as the Advanced and Developer system configuration sections in the Admin, are not available in production mode.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/set-mode
    quotes:
      - 'bin/magento deploy:mode:show'
      - 'bin/magento deploy:mode:set production'
      - 'Enabled maintenance mode'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/templates/product/image_with_borders.phtml
    quotes:
      - 'loading="lazy"'
  - url: https://web.dev/articles/lcp-lazy-loading?hl=en
    quotes:
      - 'at the cost of a delayed LCP'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/templates/product/view/gallery.phtml
    quotes:
      - 'class="gallery-placeholder__image"'
      - '"mage/gallery/gallery": {'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/adminhtml/system.xml
    quotes:
      - '<label>Use CSS critical path</label>'
      - 'Be sure that you have critical.css file for your theme.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/performance-best-practices/configuration
    quotes:
      - "this setting isn't recommended for stores where the first page load time is extremely critical, because all JS content will be loaded on the first call."
      - 'We do not recommend using deprecated settings like merging JS and CSS files'
  - url: https://docs.hyva.io/welcome/technical-vision.html
    quotes:
      - 'got rid of the parts we would gladly live without (Knockout, RequireJS, and jQuery)'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/PageCache/Model/Config.php
    quotes:
      - 'public const BUILT_IN = 1;'
order: 3
---

Find out first whether the server or the browser is slow. If the HTML itself takes long to arrive, the page cache is not doing its job. If it arrives quickly and the main image is late, look at images and CSS. The general method is in [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Is the page cached?

With Magento's own Varnish file, the pages it serves carry an `X-Magento-Cache-Debug` header of `HIT`, `MISS` or `UNCACHEABLE`.[^5] Load a category page twice and read the header in the Network panel. The second load should be a hit.

| What you see | What it means |
|---|---|
| `UNCACHEABLE` on ordinary pages | Often a block in the layout marked `cacheable="false"` |
| `MISS` again and again | The cache is emptied often, or each address is new to it |
| No header | Varnish is not in front, or the host changed its configuration |
| `UNCACHEABLE` on cart, checkout and account pages | Normal: these are never cached[^5] |

**One block can switch the cache off.** A single uncacheable block stops caching for the page it is on. In `default.xml`, it does so for the whole site.[^1] Extensions are a common source. Search `app/code`, `app/design` and `vendor` for `cacheable="false"`.

**The default cache is the slow one.** A new store uses the built-in cache[^14] with a lifetime of 86,400 seconds, one day.[^3] Adobe strongly recommends Varnish in production and calls the built-in cache much slower.[^2] Adobe's cloud hosting uses Fastly instead.[^4]

**Campaign links can miss the cache.** Magento's Varnish file drops common parameters such as `gclid`, `fbclid` and `utm_` before it looks up a page.[^5] A parameter that is not on its list, such as TikTok's [`ttclid`](doc:tiktok-ads/setup/server-side), makes a new cache entry for each click. Add it to your Varnish file.

**Cleaning the cache slows the next visitors.** Each clean empties Varnish too.[^4] Avoid doing it at busy times.

## Is the store in production mode?

Run `bin/magento deploy:mode:show`. A store where nobody set a mode runs in default mode, which Adobe says is not meant for production.[^6] `bin/magento deploy:mode:set production` changes it, and puts the store in maintenance mode while it works,[^7] so pick a quiet hour.

## The main image is late

On category pages, Magento's template puts `loading="lazy"` on every product image, including the first row.[^8] Lazy-loading images at the top of the page can [delay LCP](doc:concepts/web-performance/lazy-loading).[^9] Override `product/image_with_borders.phtml` in your theme and leave the attribute off the first few products.

On product pages, the main photo is in the HTML and is not lazy. JavaScript then replaces it with the gallery.[^10] Keep the placeholder if you change the gallery, or the photo has to wait for the scripts.

## CSS and JavaScript

- **Critical CSS** is a built-in setting, **Use CSS critical path**. It loads the other stylesheets later, and needs a `critical.css` file in the theme.[^11] Without one, visitors see an [unstyled page first](doc:magento/troubleshoot/layout-shift#critical-css-without-the-file).
- **JavaScript bundling** can hurt a first visit, because it loads all scripts at once. Adobe advises against it where the first load matters, and advises against merging JS and CSS files.[^12]
- These options are in the **Developer** section of the configuration, which the Admin hides in production mode.[^6] Change them on a development copy and deploy the result.
- **A lighter theme** is the largest change. Hyvä drops RequireJS, Knockout and jQuery,[^13] but extensions made for Luma need [separate support](doc:magento#what-makes-it-different).
