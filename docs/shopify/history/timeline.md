---
title: Timeline
summary: Shopify from a snowboard shop to a public company, and the platform changes that still explain old code and old advice.
status: proven
checked: 2026-12-22
recheck: 2027-03-01
sources:
  - url: https://en.wikipedia.org/wiki/Shopify
    quotes:
      - "Shopify was founded in 2006 by friends Tobias Lütke, Daniel Weinand and Scott Lake after launching Snowdevil, an online store for snowboarding equipment, in 2004"
      - "Lütke, a computer programmer by trade, instead built his own"
      - "In June 2009, Shopify launched an application programming interface (API) platform and App Store"
      - "In August 2013, Shopify launched Shopify Payments in partnership with Stripe"
      - "Shopify went public via an initial public offering on May 21, 2015"
      - "In May 2023, Shopify laid off approximately 20% of its workforce and sold Shopify Logistics, its in-house logistics arm, to Flexport"
      - "transfer its U.S. listing from the NYSE to the Nasdaq Global Select Market. Shopify began trading as a Nasdaq-listed security on March 31"
  - url: https://www.shopify.com/news/shopify-launches-shopify-plus
    quotes:
      - "Feb. 4, 2014"
      - "has today announced the launch of Shopify Plus"
  - url: https://www.shopify.com/news/the-most-flexible-scalable-and-high-performing-shopify-ever-major-platform-investments-unveiled-at-unite-2021-give-entrepreneurs-limitless-creative-power
    quotes:
      - "June 29, 2021"
      - "including sections on all pages to personalize every aspect of a store, a new editor experience, and theme app extensions"
      - "a new default theme that is faster and more beautiful than ever: Dawn"
  - url: https://changelog.shopify.com/posts/central-and-secure-customer-behavior-analysis-with-pixels
    quotes:
      - "October 03, 2022"
      - "You can now add and manage all pixels, on your online store and checkout, from one place in the Shopify admin"
  - url: https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
    quotes:
      - "February 13, 2023"
      - "checkout.liquid customizations will no longer work for in-checkout pages starting August 13, 2024"
      - "which include their Information, Shipping, and Payment Pages"
  - url: https://shopify.dev/docs/api/admin-rest/usage/rate-limits
    quotes:
      - "The REST Admin API is a legacy API as of October 1, 2024"
  - url: https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
    quotes:
      - "July 21, 2025"
      - "Web pixels now automatically load on Customer Account and Order Status Pages"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status
    quotes:
      - "Script tags on the Order status page were sunset for Plus stores on August 28, 2025, and for all other stores on August 26, 2026"
  - url: https://shopify.dev/changelog/posts/the-product-variant-limit-is-now-2048-for-all-merchants
    quotes:
      - "October 15, 2025"
      - "create products with up to 2,048 variants in Shopify, exceeding our historical variant limit of 100"
  - url: https://changelog.shopify.com/posts/new-default-setting-for-pixel-data-sharing
    quotes:
      - "January 13, 2026"
      - "You'll see the setting enabled immediately for all active marketing pixels"
      - "we will pause data sharing until we see new signals"
  - url: https://changelog.shopify.com/posts/shopify-scripts-can-no-longer-be-edited-or-published
    quotes:
      - "June 30, 2026"
      - "All Shopify Scripts will stop executing entirely"
      - "discounts, shipping, and payments"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "Since October 1, 2026, apps built by partners can't create or update script tags"
      - "On March 1, 2027, script tags stop loading on storefronts"
  - url: https://shopify.dev/docs/storefronts/themes/os20
    quotes:
      - "Online Store 2.0 introduces a new JSON template format"
  - url: https://plausible.io/docs/shopify-integration
    quotes:
      - "Shopify has switched off Additional scripts and checkout.liquid customizations on the Thank you and Order status pages: on 28 August 2025 for Shopify Plus stores and on 26 August 2026 for all other plans"
---

## The company

The dates in this table are from Wikipedia,[^1] except Shopify Plus, which is from Shopify's announcement.

| Date | Event |
|---|---|
| 2004 | Tobias Lütke and friends open Snowdevil, an online snowboard shop, on software he wrote himself |
| 2006 | That software becomes Shopify. The founders are Lütke, Daniel Weinand and Scott Lake |
| June 2009 | API and App Store |
| August 2013 | Shopify Payments, built with Stripe |
| February 4, 2014 | Shopify Plus, for large brands[^2] |
| May 21, 2015 | Shares start trading |
| May 2023 | Sells its logistics business to Flexport and cuts about 20% of staff |
| March 31, 2025 | Moves its US listing from the NYSE to Nasdaq |

## The platform

| Date | Change | What it explains |
|---|---|---|
| June 29, 2021 | Online Store 2.0: sections on every page, theme app extensions and the Dawn theme[^3] | Why older guides mention `product.liquid` and your theme has `product.json`[^13] |
| October 3, 2022 | Pixels get their own page in the admin[^4] | Where tracking belongs now |
| February 13, 2023 | Shopify announces the end of `checkout.liquid`[^5] | |
| August 13, 2024 | `checkout.liquid` stops working for the information, shipping and payment pages[^5] | Why "Plus lets you add scripts to checkout" is wrong today |
| October 1, 2024 | The REST Admin API becomes legacy[^6] | Old code samples that call `admin/products.json` |
| July 21, 2025 | Pixels load on order status and customer account pages[^7] | |
| [[fact:shopify#order_status_scripts_end_plus]] | Script tags[^8] and the **Additional scripts** box[^14] end on the order status page for Plus stores | Purchases that vanished from reports |
| October 15, 2025 | Products can have 2,048 variants instead of 100[^9] | Apps that split one product into several |
| January 13, 2026 | Shopify announces that it will pause marketing pixels that bring no traffic or sales[^10] | Ad pixels that go quiet without an error |
| June 30, 2026 | Shopify Scripts, the old way to customize discounts, shipping and payment, stop running[^11] | Discounts that disappeared from checkout |
| [[fact:shopify#order_status_scripts_end_other]] | Script tags[^8] and the **Additional scripts** box[^14] end on the order status page for all other stores | Purchases that vanished from reports |
| October 1, 2026 | Apps from partners can no longer create script tags[^12] | |
| [[fact:shopify#script_tags_end]] | Remaining script tags stop loading (planned)[^12] | Old apps that will stop working |

## Does an old Shopify scripts tutorial still apply?

Look for the job the code did. The word *script* appears in three different migration histories.

- **A discount or shipping rule changed the order.** Check the Shopify Scripts retirement date.
- **A purchase tag reported the order.** Find the row for the order status page and the store's plan. Map the old trigger to a [customer event](doc:shopify/reference/events).
- **An app loaded JavaScript on product pages.** Check the script tag dates. The day an app loses the ability to create a tag and the day an existing tag stops loading answer different questions.

For a file edited directly in the theme, start with the [theme layout](doc:shopify/use/themes). A filename ending in `.js` alone tells you nothing about which deadline applies.
