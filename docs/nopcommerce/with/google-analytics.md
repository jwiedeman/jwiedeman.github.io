---
title: Google Analytics on nopCommerce
summary: The bundled plugin sends page views from the browser and paid orders from the server. Product views, refunds and unpaid orders are the parts to test.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/plugins-in-nopcommerce.md
    quotes:
      - 'Configuration → Local plugins'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/GoogleAnalyticsPlugin.cs
    quotes:
      - 'GoogleId = "G-XXXXXXXXXX"'
      - '_widgetSettings.ActiveWidgetSystemNames.Add(GoogleAnalyticsDefaults.SystemName);'
      - 'Copy the <b>MEASUREMENT ID</b> into the <b>ID</b> box below'
      - 'Copy the API secret into the <b>API Secret</b> box below'
      - 'This setting only applies to sending eCommerce information via the Measurement Protocol.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Components/WidgetsGoogleAnalyticsViewComponent.cs
    quotes:
      - 'stringBuilder.AppendLine("dataLayer.push({");'
      - '''event'': ''view_item'','
      - 'if (!_googleAnalyticsSettings.EnableEcommerce)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/EventConsumer.cs
    quotes:
      - '//we use HTTP requests to notify GA about new orders (only when they are paid)'
      - '//ecommerce is disabled'
      - 'Google Analytics. Error processing order from server side'
      - 'var sendRequest = order.PaymentStatus == PaymentStatus.Paid;'
      - 'Value = orderTotal,'
      - 'UserId = order.CustomerId.ToString(),'
      - 'UserId = shoppingCartItem.CustomerId.ToString(),'
      - 'httpContext.Request.Cookies.TryGetValue(GoogleAnalyticsDefaults.ClientIdCookiesName, out var clientId);'
      - 'HandleEventAsync(EntityInsertedEvent<ShoppingCartItem> eventMessage)'
      - 'HandleEventAsync(EntityDeletedEvent<ShoppingCartItem> eventMessage)'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm
    quotes:
      - 'event: "view_item",'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtag
    quotes:
      - 'gtag("event", "view_item", {'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Orders/OrderProcessingService.cs
    quotes:
      - 'order.PaymentStatus = result.NewPaymentStatus;'
      - 'order.OrderTotal == totalAmountRefunded ? PaymentStatus.Refunded : PaymentStatus.PartiallyRefunded'
      - 'new OrderRefundedEvent(order, request.AmountToRefund)'
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag
    quotes:
      - '24-hour session attribution window'
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/changelog
    quotes:
      - 'Added support for accepting a client ID cookie for client_id and a session ID cookie for session_id.'
      - 'We still recommend sending non-cookie values for client_id and session_id'
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference?client_type=gtag
    quotes:
      - 'Send the full value of the cookie.'
      - 'Required. The API Secret from the Google Analytics UI.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/GoogleAnalyticsDefaults.cs
    quotes:
      - 'https://www.google-analytics.com/debug/mp/collect'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Plugins/Nop.Plugin.Widgets.GoogleAnalytics/Api/GoogleAnalyticsHttpClient.cs
    quotes:
      - 'Google Analytics validation error (Measurement Protocol):'
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events?client_type=gtag
    quotes:
      - 'Events sent to the validation server don''t show up in reports.'
      - 'The validation server does not validate api_secret'
---

nopCommerce ships with a Google Analytics plugin. Install it under **Configuration → Local plugins**,[^1] then enter the Measurement ID and a Measurement Protocol **API Secret** from GA4,[^2] and tick **Enable eCommerce**. Without the API secret, page views still work, but Google requires the secret for server events,[^10] so orders are not recorded.

Finish the settings right after installing. The plugin is active at once, with `G-XXXXXXXXXX` as its ID.[^2]

This page describes the plugin's source code as of release 5.00.2. We read the consequences from that code and did not measure them on a live store.

## What it sends

The browser events come from the plugin's view component,[^3] the server events from its event handler.[^4]

| Event | Sent from | When |
|---|---|---|
| Page view | Browser | Every page |
| `view_item`, `view_item_list`, `view_cart` | Browser | Product pages, any page that shows a list of products, and the cart, with eCommerce enabled |
| `add_to_cart`, `remove_from_cart`, `add_to_wishlist`, `remove_from_wishlist` | Server | When a line is added to or removed from the cart or wishlist, even with eCommerce disabled. A changed quantity sends nothing |
| `purchase` | Server | When the order is marked **paid** |
| `refund` | Server | See below |

There is no `begin_checkout`, `add_shipping_info` or `add_payment_info`.

## Problems to check for

**Browser ecommerce events may be ignored.** The plugin loads gtag.js but writes `view_item` and the others as `dataLayer.push({event: ...})`.[^3] That is the format Google documents for Tag Manager.[^5] For gtag.js it documents `gtag("event", ...)`.[^6] Without a container to pick up those pushes, expect them to be missing from GA4.

**Refunds may never arrive.** The plugin sends `refund` only if the order's payment status is still Paid.[^4] nopCommerce changes the status to Refunded or Partially refunded before it raises the event.[^7] If one is sent, it carries the order's full value, not the refunded amount.[^4]

**Unpaid orders are not counted.** Orders paid by check or on account appear when staff mark them paid, or not at all. Google only joins a server event to the visit within 24 hours of the session's start,[^8] so an order marked paid days later can lose its source.

**A customer number is always sent.** Every server event carries the nopCommerce customer ID as the user ID,[^4] for guests too, and even with **Include customer ID** off. That option only affects the browser. If you [count people by user ID](doc:google-analytics/setup/user-id), keep this in mind.

**Server events do not check consent.** The handler reads the `_ga` cookie if there is one and sends the event either way.[^4] Consent settings in the browser do not stop it.

Compare a day of paid orders with GA4 and look at their session source before you report on them. If the numbers are off, turn off eCommerce in the plugin and send `purchase` from a plugin of your own in the `checkout_completed_top` zone. The server-side cart events will continue, because they ignore that setting.

## The cookie format is no longer a fault

The plugin sends the whole `_ga` cookie as the client ID and the whole session cookie as the session ID. Older advice calls this a bug that separates orders from visits. Google has accepted full cookie values since February 17, 2026,[^9] and its reference now describes sending them.[^10] It still recommends the plain numbers.[^9]

## Testing

**UseSandbox** sends server events to Google's validation endpoint,[^11] which checks the format and records nothing.[^13] It does not affect page views.[^2] It does not check the API secret either,[^13] so a wrong secret passes the test. Turn the setting off afterwards. Validation errors are written to **System → Log** as "Google Analytics. Error processing order from server side", or "shopping cart" instead of "order".[^4] Open the entry: the details contain "Google Analytics validation error" and Google's answer.[^12]
