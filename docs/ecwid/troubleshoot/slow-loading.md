---
title: Slow loading
summary: The store is an application that starts after your page does. Show a static snapshot first where you can, and keep the number of products per page low.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/static-store-pages.md
    quotes:
      - "allow generating a lightweight HTML snapshot of the home page or specific category/product pages"
      - "you can dramatically increase the loading speed of the Ecwid storefront on your website"
      - "These integrations have static store pages enabled out of the box."
      - "you need access to the HTML and JS code of your website"
      - "We recommend using lazy loading as it should give better website performance scores."
      - "GET requests for static code don't require access tokens"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/includes/class-ecwid-static-page.php
    quotes:
      - "$is_home_page = Ecwid_Store_Page::is_store_home_page(); if ( ! $is_home_page ) { return false; }"
      - "if ( ! Ecwid_Seo_Links::is_enabled() ) { return false; }"
      - "if ( isset( $store_page_params['enable_catalog_on_one_page'] ) && $store_page_params['enable_catalog_on_one_page'] ) { return false; }"
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/dynamic-loading-for-storefront-widget.md
    quotes:
      - "Dynamic embedding of the storefront widget is slower than the direct one."
      - "60 means that Ecwid will load up to 60 products per page"
  - url: https://www.ecwid.com/blog/how-to-improve-website-loading-time.html
    quotes:
      - "Ecwid automatically compresses your product images"
      - "Collapsing categories and showing fewer products on the storefront page can help speed up content downloads"
      - "Just make sure you’re using lightweight pictures for your website theme."
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/instant-site-section-load-events.md
    quotes:
      - "These blocks improve overall website loading speed by loading and unloading dynamically depending on the viewport"
  - url: https://plugins.svn.wordpress.org/ecwid-shopping-cart/tags/7.0.11/js/static-page.js
    quotes:
      - "var staticDivEventsForLazyLoading = ['mousedown', 'mouseup', 'mousemove', 'contextmenu', 'keydown', 'keyup'];"
  - url: https://app.ecwid.com/script.js?1003
    quotes:
      - "script.type = 'module';"
      - "document.head.appendChild(script);"
order: 3
---

An embedded store appears late because it is built in the browser: your page loads, then Ecwid's `script.js`, which in turn adds the storefront's real code to the page.[^7] Nothing on your own server shortens that chain. A static snapshot does, by showing the products before any of it has run.

## Turn on static pages

Ecwid can produce an HTML copy of the store's home page, a category or a product. Visitors see that first, and the working store replaces it when ready. Ecwid says that this speeds up the storefront dramatically.[^1]

| Your site | What to do |
|---|---|
| WordPress or Wix with Ecwid's own plugin or app | It is on by default[^1] |
| Custom site or another CMS | Fetch the snapshot from Ecwid's REST API on your server and add the Storefront SDK. No access token is needed, but you must be able to edit the site's HTML and JavaScript[^1] |

For a custom site, Ecwid recommends its lazy loading variant.[^1]

### WordPress shows it on one page only

In version 7.0.11 of the plugin, the fast snapshot is used only on the store's home page. It is skipped if the plugin's SEO-friendly links are off, or if the store page is set to show the whole catalog on one page.[^2] If your store page is slow, check those two settings before you buy a caching plugin.

There is a price. The plugin does not start the real store until the visitor moves the mouse, touches the screen or presses a key.[^6] The first click then has to wait for the download, and [analytics stay silent until then](doc:ecwid/troubleshoot/events-not-firing#wordpress-nothing-fires-until-the-visitor-moves).

## Ask for fewer products

The embed code sets how many products load at once. In `views=grid(1,60)`, the 60 is the number per page.[^3] Lower it if the category page is the slow one. Ecwid also suggests showing fewer products and collapsing categories on the store's first page.[^4]

## Embed it the direct way

Ecwid has a second embed method that creates and destroys the store by script, for sites that change pages without reloading. Ecwid says it is slower than the direct embed and should be used only when you need it.[^3] If a developer chose it for an ordinary site, replace it with the standard code.

## Images

Ecwid compresses product images for you. Images in your website's theme are your own job.[^4]

## Instant Site

Sections load and unload as the visitor scrolls,[^5] so what matters most is the first section. Keep large images and embedded widgets out of it.

## Is it the store or your site?

Make a blank page on the same site with only the embed code, and measure it next to the real store page. If the blank page is quick, the delay comes from the theme, plugins or tags around the store. If both are slow, use the steps above. [LCP](doc:concepts/web-performance/lcp) explains the measure to compare.
