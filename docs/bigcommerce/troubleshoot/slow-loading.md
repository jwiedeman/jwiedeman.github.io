---
title: Slow loading (LCP)
summary: Which speed work BigCommerce already does, and the theme and script settings that most often delay the main image.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Content-Delivery-Network
    quotes:
      - 'BigCommerce partners with Cloudflare to power our platform''s CDN'
      - 'All stores use BigCommerce''s CDN by default.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Optimizing-Your-Images
    quotes:
      - 'The BigCommerce CDN will compress images using the lossless setting.'
      - 'This setting cannot be configured separately per store.'
      - 'BigCommerce stores with Stencil themes based on Cornerstone 4.0 or newer use the srcset attribute to handle responsive images.'
      - 'the optimal size for your product photos is 1280 x 1280 pixels'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/common/responsive-img.html
    quotes:
      - 'it should be disabled for high-priority above-the-fold images'
      - 'will load a low-res image which will be replaced by lazysizes'
      - 'Use this for high-priority images that are above the fold.'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/products/product-view.html
    quotes:
      - 'image=product.main_image class="productView-image--default" fallback_size=theme_settings.product_size lazyload=theme_settings.lazyload_mode'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/config.json
    quotes:
      - '"lazyload_mode": "lazyload+lqip"'
      - '"version": "6.23.0"'
      - '"author_name": "BigCommerce"'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/carousel.html
    quotes:
      - '{{#if @first}} {{> components/common/responsive-img image=stencil_image class="heroCarousel-image" fallback_size=''1280w'' lazyload=''disabled'' }}'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/stencil/deployment/early-hints
    quotes:
      - 'If the store is not using the Cookie Consent feature, BigCommerce marks all scripts for preloading.'
      - 'If a store uses the Cookie Consent feature, BigCommerce only marks scripts marked as Essential for preloading.'
      - 'Assets loaded through the {{stylesheet}} or {{getFontsCollection}} Handlebars helpers are automatically marked for preloading.'
      - 'theme developers must mark the highest-priority resources within their theme for preloading'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Platform-Limits
    quotes:
      - 'Page load timeout 8 seconds'
      - 'we recommend stores to have no more than 10,000 products per category'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/development/cdn-and-images
    quotes:
      - 'The BigCommerce CDN already transforms images, so this component skips the Next.js transformation step.'
      - 'From sizes, the component generates a srcset of CDN URLs'
      - 'to get responsive images, query the urlTemplate field instead'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/development/optimization
    quotes:
      - 'Each lookup is an additional blocking API request, so Catalyst caches the results in a KV store.'
      - 'route data is cached only in memory, which isn''t shared across server instances'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/schemaTranslations.json
    quotes:
      - '"default": "Lazyloading Mode"'
      - '"default": "Image Loading"'
  - url: https://github.com/bigcommerce/cornerstone/blob/6.23.0/templates/components/products/card.html
    quotes:
      - 'lazyload=theme_settings.lazyload_mode'
order: 3
---

BigCommerce runs the servers and the CDN, which is Cloudflare and is on for every store.[^1] It compresses images without loss, and there is no per-store setting for it.[^2] So the work is in the theme, the images and the scripts. For what LCP measures and how to find the element, see [Largest Contentful Paint](doc:concepts/web-performance/lcp).

The file names below are from Cornerstone 6.23.0, BigCommerce's own base theme.[^5] Yours may differ.

## The product image loads late

Cornerstone lazy-loads the main product image, although it is usually the largest thing on the page. The image follows a theme setting,[^4] and the default shows a low-resolution version until a script swaps in the real one.[^5] The theme's own notes say to turn this off for images at the top of the page.[^3]

You can fix it in two ways:

- **In the theme file.** In `templates/components/products/product-view.html`, find the main image and change `lazyload=theme_settings.lazyload_mode` to `lazyload='disabled'`. Leave the thumbnails as they are. This is the better fix, but it makes the theme a [custom one that no longer updates](doc:bigcommerce/troubleshoot/common-problems#the-theme-stopped-getting-updates).
- **In Page Builder.** Under the theme's Image Loading settings, set **Lazyloading Mode** to **Disabled**.[^11] No code, but the setting also covers product grids,[^12] so long category pages then load all their images at once.

The first slide of the home page carousel already loads at once.[^6] If the carousel is slow, look at the image itself.

## Images are too large

Themes based on Cornerstone 4.0 or later offer the browser several sizes and let it choose.[^2] It does nothing for an `<img>` tag you write yourself in a page, banner or HTML widget, so resize those images before you upload them. For product photos BigCommerce suggests 1280 by 1280 pixels.[^2]

## Scripts compete with the page

BigCommerce tells the browser about important files before the page is ready, through Early Hints. Stylesheets and fonts are included automatically.[^7]

Script Manager entries are included too, and the rule is easy to miss. If the cookie banner is off, **every** script is marked for early loading. If it is on, only the Essential ones are.[^7] A store with no banner and twenty tags therefore asks for all of them at the start, ahead of the images.

- Remove tags nobody uses. Look for apps you uninstalled.
- Give scripts their real category. One left as Essential loads early for everyone.
- Move chat, review and survey tools to the footer with the **Defer** [load method](doc:bigcommerce/setup/add-scripts), so they do not hold up the page.

Files your theme adds with the `{{cdn}}` helper are not hinted until you add `resourceHint='preload'`.[^7] Use it only for what draws the top of the page.

## The server is slow to answer

BigCommerce lists a page load timeout of 8 seconds. It recommends no more than 10,000 products in a category.[^8] On a slow category page, reduce the products shown per page and the product data the template asks for.

If the store sits behind your own proxy, load the same page on its `mybigcommerce.com` address. A clear difference points to the proxy.

## Catalyst

- Use Catalyst's own `<Image>` component with the `urlTemplate` field, and set `sizes`. BigCommerce's CDN then does the resizing instead of your host.[^9]
- On a host other than BigCommerce or Vercel, connect a shared key-value store such as Upstash. Without one, each server instance has to look up page addresses again, which blocks the page.[^10]
