---
title: Google Analytics on nopCommerce
summary: The bundled plugin sends page views from the browser and orders from the server, with format problems worth testing for.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/EventConsumer.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Components/WidgetsGoogleAnalyticsViewComponent.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/GoogleAnalyticsPlugin.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Orders/OrderProcessingService.cs
---

nopCommerce ships with a Google Analytics plugin. Install it under **Configuration → Local plugins**, then enter the Measurement ID and a Measurement Protocol **API Secret** from GA4, and tick **Enable eCommerce**. Without the API secret, page views still work but orders are not recorded.

This page describes the plugin's source code as of release 5.00.2. The consequences marked "check" are read from that code, not measured on a live store.

## What it sends

| Event | Sent from | When |
|---|---|---|
| Page view | Browser | Every page |
| `view_item`, `view_item_list`, `view_cart` | Browser | Product, list and cart pages, with eCommerce enabled |
| `add_to_cart`, `remove_from_cart`, `add_to_wishlist`, `remove_from_wishlist` | Server | When the cart or wishlist changes, even with eCommerce disabled |
| `purchase` | Server | When the order is marked **paid** |
| `refund` | Server | See below |

There is no `begin_checkout`, `add_shipping_info` or `add_payment_info`.

## Problems to check for

**Server events may not join the visitor's session.** GA4 uses a client ID such as `123456789.1700000000`. The plugin sends the whole `_ga` cookie, which puts `GA1.1.` in front of that number, and the whole session cookie instead of the session number. GA4 then has no reason to connect the order to the visit. The symptom is purchases with no source or campaign.

**Browser ecommerce events may be ignored.** The plugin loads gtag.js but writes `view_item` and the others as `dataLayer.push({event: ...})`, which is the Tag Manager format. gtag.js acts on `gtag('event', ...)` calls. Without a container to pick up those pushes, expect them to be missing from GA4.

**Refunds may never arrive.** The plugin sends `refund` only if the order's payment status is still Paid, but nopCommerce changes the status to Refunded or Partially refunded before it raises the event. If one is sent, it carries the order's full value, not the refunded amount.

**Unpaid orders are not counted.** Orders paid by check or on account appear when staff mark them paid, or not at all.

Compare a day of paid orders with GA4 and look at their session source before you report on them. If attribution matters, turn off eCommerce in the plugin and send `purchase` from a plugin of your own in the `checkout_completed_top` zone. The server-side cart events will continue, because they ignore that setting.

## Testing

**UseSandbox** sends server events to Google's validation endpoint, which checks the format and records nothing. Turn it off afterwards. Failures are written to the nopCommerce log.
