---
title: "WooCommerce"
summary: "Open-source ecommerce plugin that turns a WordPress site into a store."
status: proven
checked: 2026-12-22
sources:
  - url: https://wordpress.org/plugins/woocommerce/
    quotes:
      - 'WooCommerce is the open-source ecommerce platform for WordPress.'
      - 'Our core platform is free'
  - url: https://woocommerce.com/pricing/
    quotes:
      - 'only pay for the added features you use'
      - 'Free, with no monthly subscription.'
  - url: https://woocommerce.com/document/server-requirements/
    quotes:
      - 'WordPress version 7.1 or greater'
      - 'PHP version 8.3 or greater'
      - 'HTTPS support'
  - url: https://woocommerce.com/posts/woocommerce-has-arrived/
    quotes:
      - 'we can finally happily announce the release of WooCommerce'
      - 'Sep 27, 2011'
  - url: https://woocommerce.com/about/
    quotes:
      - 'In 2015, WooThemes was acquired by Automattic'
  - url: https://woocommerce.com/document/cart-checkout-blocks-status/
    quotes:
      - 'For WooCommerce stores started after the release of version 8.3 in November 2023, the Cart and Checkout blocks are the default experience'
      - 'Extensions that use hooks to render additional markup in the cart or checkout pages'
  - url: https://developer.woocommerce.com/docs/features/high-performance-order-storage/
    quotes:
      - 'From WooCommerce 8.2, released on October 2023, HPOS is enabled by default for new installations.'
      - 'WooCommerce relied on the _post and _postmeta table structures to store order information'
      - 'WooCommerce - Settings - Advanced - Custom data stores'
      - 'depending on which are the authoritative tables'
      - 'synchronization happens automatically and immediately as soon as the orders are changed in the authoritative tables'
  - url: https://woocommerce.com/document/configuring-woocommerce-settings/coming-soon-mode/
    quotes:
      - 'Stores that install WooCommerce and complete the onboarding process will default to Coming soon mode.'
  - url: https://github.com/woocommerce/woocommerce/blob/11.4.1/plugins/woocommerce/includes/admin/settings/class-wc-settings-products.php
    quotes:
      - '''desc''          => __( ''Enable AJAX add to cart buttons on archives'', ''woocommerce'' )'
  - url: https://developer.woocommerce.com/docs/theming/theme-development/template-structure/
    quotes:
      - 'any changes made in this way will disappear when the plugin or theme updates itself'
---

WooCommerce adds products, a cart, checkout, orders and payments to WordPress. The core plugin is free,[^1] with no monthly fee, and you pay for the added features you choose.[^2] You also pay for hosting. WooCommerce recommends WordPress 7.1 or later, PHP 8.3 or later and HTTPS.[^3]

WooThemes released it in 2011.[^4] Automattic bought WooThemes in 2015.[^5]

## Find out which store you have

Two stores on the same version can work in very different ways. Check these before you add code or copy advice:

| Question | Newer stores | Older stores |
|---|---|---|
| Cart and checkout | Blocks, the default for stores started after version 8.3 in November 2023 [^6] | Shortcodes and PHP templates |
| Where orders are stored | Their own database tables, the default for new installations since 8.2 [^7] | The WordPress posts tables [^7] |

**Cart and checkout matter most.** Code and extensions that add output through the old checkout hooks usually need extra work to support the blocks.[^6] To check, edit the Checkout page and see whether it holds a Checkout block or a shortcode.

Order storage is shown at **WooCommerce → Settings → Advanced → Custom data stores**.[^7] Code that reads orders with `wc_get_order()` works with both, because WooCommerce picks the right store. Direct database queries on the posts tables miss orders in a newer store, unless it is set to keep the two in sync.[^7]

## Things that surprise people

- **A new store is hidden.** After onboarding it starts in [Coming soon mode](doc:woocommerce/troubleshoot/common-problems#visitors-see-coming-soon).[^8]
- **Adding to the cart may not load a page.** Product lists can use AJAX buttons,[^9] so a tag that waits for a page view misses them. See [track store events](doc:woocommerce/setup/track-events).
- **Template edits need a child theme.** Edits made in the plugin's own files are lost at the next update.[^10]

## Who it suits

It suits stores that already run on WordPress, need control over the checkout, or sell in ways that hosted platforms do not allow.

Choose something else if nobody will look after updates, backups and security, or if you need a fixed monthly cost. A hosted platform does the first for you and is easier to budget. Very busy stores also need someone who can [tune the database and caching](doc:woocommerce/troubleshoot/slow-loading).
