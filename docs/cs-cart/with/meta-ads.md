---
title: Meta Ads on CS-Cart
summary: "The built-in Pixel Facebook add-on sends three events from the browser: page views, cart additions and orders."
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.cs-cart.com/latest/user_guide/addons/pixel_facebook/index.html
---

CS-Cart includes an add-on called **Pixel Facebook**. Install it, open its settings, and enter the pixel ID in **Facebook Pixel Identifier**. Three checkboxes control what it sends:

| Setting | Records |
|---|---|
| Track all page views | Every page |
| Track adding product to cart | Cart additions |
| Track placing order | Orders |

## Gaps

- Product views, searches and checkout starts are not listed. Catalog ads that retarget people who looked at a product depend on product views, so they need more than this add-on.
- The documentation mentions no access token and no server-side sending. Without the Conversions API, orders from browsers that block the pixel are lost.

## Counted twice

Turning on Meta's automatic event setup, or adding the pixel through Tag Manager as well, repeats events the add-on already sends. In Events Manager, use **Test Events** with the storefront open and check that one click produces one event. CS-Cart notes that normal reporting can lag by up to 20 minutes.
