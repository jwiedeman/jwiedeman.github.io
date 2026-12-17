---
title: Google Analytics on Snipcart
summary: The dashboard integration finds gtag.js on your page and sends orders; it fails without a message to the buyer when it cannot find it.
status: imported
sources:
  - https://snipcart.com/blog/setting-up-google-analytics-e-commerce-tracking-with-snipcart
  - https://support.snipcart.com/t/google-analytics-is-not-tracking-e-commerce-data/35
  - https://support.snipcart.com/t/automatic-google-analytics-tracking-not-working/951
  - https://support.snipcart.com/t/ga4-updated-integration/3414
---

Snipcart has a Google Analytics integration that you turn on in the dashboard, under **Store configurations → Checkout & cart**. It does not load Google Analytics. It looks for a tag you have already put on the page and sends the order to it.

## It needs gtag.js directly on the page

Snipcart staff have said the integration works with the Google tag (gtag.js). If GA4 is loaded only through a Tag Manager container, the integration may not find it. The sign is a browser console message saying that e-commerce tracking is enabled but no service was found.

The same message has been reported when Snipcart starts before gtag.js is ready. Put the Google tag in the `<head>`, above Snipcart.

## What is uncertain

Snipcart's setup article was written for Universal Analytics and is marked outdated. A note on it says the same method works for GA4, but no current page lists the GA4 events or fields that are sent. Users reported trouble with GA4 ecommerce as recently as November 2024. Place a live order for a small amount and look for `purchase` in GA4 before you rely on it.

## Sending events yourself

For a full funnel, or with Tag Manager, leave the integration off and use [Snipcart's browser events](doc:snipcart/setup/add-scripts). Map `item.added` to `add_to_cart`, `item.removed` to `remove_from_cart` and `cart.confirmed` to `purchase`. Do not run both: each would send its own `purchase`.
