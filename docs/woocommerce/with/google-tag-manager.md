---
title: "Google Tag Manager on WooCommerce"
summary: "WooCommerce has no data layer of its own; a plugin must supply one, and the two main choices differ in which events they push."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/woocommerce/google-listings-and-ads/blob/3.14.0/readme.txt
    quotes:
      - 'add its snippet to the storefront with `view_item`, `add_to_cart` and `purchase` events in the data layer'
      - 'When the container already tracks the same Google Ads conversion, the plugin''s own conversion tag turns off automatically.'
      - '= 3.12.0 - 2026-12-08 ='
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/readme.txt
    quotes:
      - 'Support for the Cart, Checkout, Mini-Cart, Product Collection and cross-sell blocks'
      - 'Refunds reported from the server through the Google Data Manager API'
      - 'server-side refund events (experimental)'
      - 'Go to Settings / Google Tag Manager and enter your Google Tag Manager container ID'
      - 'do not redirect users back to your website after a successful transaction by default'
      - 'Enable auto-return in your payment gateway settings.'
      - 'Since version 2.0 the plugin also offers two settings'
      - 'missed purchase event on the next page the customer views in the same browser session'
  - url: https://github.com/woocommerce/google-listings-and-ads/blob/3.14.0/src/Google/GlobalSiteTag.php
    quotes:
      - 'connected Tag Manager container''s own snippet already tracks the same conversion'
      - 'item_id: "gla_%s"'
      - 'the GTM dataLayer pushes need a connected'
      - '''woocommerce_before_thankyou'','
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/WooCommerce/AdminSchema.php
    quotes:
      - 'default_value: false, label: __( ''Track e-commerce'''
      - 'default_value: array( ''processing'', ''on-hold'', ''completed'' )'
      - 'Cash on Delivery (Processing) and bank transfer (On hold) count at checkout'
      - 'default_value: 30, label: __( ''Only track orders younger than'''
      - 'enter the maximum age (in minutes) of the order or its payment'
      - 'this cannot capture orders where the buyer pays via an asynchronous gateway and never returns to the site'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Modules/Container/AdminSchema.php
    quotes:
      - 'User roles to exclude'
      - 'Do not load the GTM container on the frontend when the logged in user has any of the checked roles.'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/src/Ecommerce/Helpers.php
    quotes:
      - 'public const ORDER_TRACKED_META = ''_ga_tracked'';'
---

Loading the container is easy. The work is getting product and order data into the data layer, so choose one plugin to do both jobs. This page describes GTM4WP 2.1.2 and Google for WooCommerce 3.14.0.

| | GTM4WP | Google for WooCommerce |
|---|---|---|
| Tag Manager support | Its main purpose | Added in version 3.12.0, December 2026 [^1] |
| Events | GA4 ecommerce events, plus optional, experimental server-side refunds [^2] | `view_item`, `add_to_cart` and `purchase` [^1] |
| Cart and Checkout blocks | Supported [^2] | No cart-page or checkout events listed [^1] |
| Good for | Full funnel reporting | Google Ads stores that only need the basics |

Google for WooCommerce pushes these events only when you connect a container in it.[^3] If you do that while GTM4WP is also active, product view, add to cart and purchase are pushed twice under the same event names. The product IDs do not even match, because Google for WooCommerce adds `gla_` in front.[^3]

## Set up GTM4WP

1. Go to **Settings → Google Tag Manager** and enter the container ID.[^2]
2. In the WooCommerce settings, turn on **Track e-commerce**, which is off by default.[^4] Without it you have a container and no store events.
3. Check **Order statuses that trigger the purchase event**. The default is Processing, On hold and Completed, so cash on delivery and bank transfer orders count before any money arrives.[^4]
4. Under **User roles to exclude**, choose Administrator and Shop manager if you do not want staff visits.[^5]

## Purchases that go missing

Both plugins push `purchase` when WooCommerce shows its order confirmation. Three things break that:

- **Gateways that do not return the customer.** Turn on auto-return in the gateway. PayPal and some others leave it off.[^2]
- **Custom thank-you pages** from funnel plugins, which may not run WooCommerce's own hooks. GTM4WP 2.0 and later has a setting for a custom confirmation page. Its **Reliable purchase tracking** setting sends a missed purchase on the customer's next page in the same browser session.[^2] Neither helps if the customer never comes back.[^4]
- **Another plugin marked the order first.** GTM4WP records a sent order in the field `_ga_tracked`,[^6] which [Google Analytics for WooCommerce](doc:woocommerce/with/google-analytics#double-counting) also uses.

GTM4WP also ignores orders older than the limit in **Only track orders younger than**, 30 minutes by default,[^4] so reopening an old confirmation page is not a valid test.

## Google Ads conversions

Google for WooCommerce turns off its own Ads conversion tag when the container it is connected to already tracks the same conversion.[^3] That check covers only the connected container. If GTM4WP or the theme loads a different one, look for two conversions per order.
