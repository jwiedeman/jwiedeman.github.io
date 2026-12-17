---
title: Google Analytics 4 on Shopify
summary: Use the Google & YouTube app. What it sends from Shopify, what it cannot do, and why its numbers differ from Shopify's.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
  - https://support.google.com/analytics/answer/16000892
  - https://support.google.com/analytics/answer/16091176
  - https://support.google.com/analytics/answer/12183125
  - https://support.google.com/analytics/answer/16030792
  - https://support.google.com/google-ads/answer/15642481
  - https://support.google.com/google-ads/answer/16424072
  - https://support.google.com/merchants/answer/16031492
  - https://help.shopify.com/en/manual/reports-and-analytics/google-analytics/google-analytics-setup
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/custom-pixels/gtm-tutorial
  - https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
---

Use the **Google & YouTube** app, on every plan. It is the only setup Google supports for seeing checkout and purchases on Shopify. GA4 in the [theme](doc:google-analytics/setup/install) misses checkout completely, and GA4 in a custom pixel loses features and gets no help from Google.

| Setup | Storefront | Checkout and purchase | Custom dimensions | Supported by Google |
|---|---|---|---|---|
| Google & YouTube app | Yes | Yes | No | Yes |
| Google tag in the theme | Yes | No | Yes | Yes, but incomplete |
| Google tag in a custom pixel | Yes, degraded | Yes | Yes | No |

## Set it up

1. Install **Google & YouTube** from the Shopify App Store.
2. Connect a Google account that is a **direct administrator** of the GA4 property. You do not need Merchant Center.
3. Connect the property, or skip that and add the `G-` ID by hand under **Settings → Google tags → Manage**.
4. Finish every step until **Complete setup**. Until you do, the settings cannot be opened.
5. [Remove the old tags](#events-counted-twice).

The app connects one account of each type. To feed a second property, add its tag ID by hand.

## What it sends

| GA4 event | Comes from |
|---|---|
| `page_view` | `page_viewed` |
| `view_item_list` | `collection_viewed` |
| `view_item` | `product_viewed` |
| `search` | `search_submitted` |
| `add_to_cart` | `product_added_to_cart` |
| `remove_from_cart` | `product_removed_from_cart` |
| `view_cart` | `cart_viewed` |
| `begin_checkout` | `checkout_started` |
| `add_shipping_info` | Address or shipping details given at checkout |
| `add_payment_info` | `payment_info_submitted` |
| `purchase` | `checkout_completed` |

Every event carries `shopify_event_name`, so you can tell which Shopify event caused it.

There is no `refund` event. GA4 revenue stays at the original amount after a refund, while Shopify's net sales go down.

## What the app cannot do

- Custom dimensions and metrics, or any extra parameter
- Cookie settings in code (`cookie_domain`, `cookie_expires` and the rest)
- A server container address for server-side tagging
- [Google Tag Manager](doc:shopify/with/google-tag-manager)

If you move an existing tag into the app, these settings are dropped. Some of them can be set in the GA4 admin instead.

## What breaks in a custom pixel

Google lists these as unreliable inside [Shopify's sandbox](doc:shopify/setup/add-scripts#what-the-sandbox-breaks): automatically collected events, enhanced measurement, events created or modified in GA4, cross-domain measurement, consent URL passthrough and Tag Assistant. Page addresses also arrive as the sandbox's address, unless you turn off the automatic page view and send your own from `page_viewed`.

Choose this only if you must have custom parameters on purchases and accept the losses.

## Events counted twice

The app does not remove earlier installations. Look in all of these places:

1. **Theme code.** Search `layout/theme.liquid` and the snippets for `gtag/js`, `G-` and `GTM-`.
2. **[[fact:shopify#customer_events_path]] → Custom pixels.** Include any you did not create. In February 2025 Shopify turned Google Analytics tags from **Online Store → Preferences** into custom pixels.
3. **Google Tag Manager**, if a container with GA4 tags is in the theme.
4. **Other apps** that send to GA4.

To prove it, place one test order and look for one `purchase` in GA4's realtime report.

`begin_checkout` is different. Shopify sends `checkout_started` **each time** a customer enters checkout, so someone who goes back to the cart and returns is counted again. That is not a duplicate tag.

## Values that do not match

| Source | What "value" means |
|---|---|
| Google & YouTube app | Items minus discounts. No tax, no shipping |
| Custom pixel copied from Shopify's help page | `totalPrice`: includes tax |
| Shopify order total | What the customer paid |

Changing from one setup to another therefore moves revenue in GA4 without any change in sales. The app's own figure also dropped for stores with order-level discounts on April 24, 2025, when it began subtracting them.

If an event has no currency, the app sends `USD`. A store that sells in another currency and sees US dollars in GA4 should look there first.

## Order IDs

Google lists `transaction_id` on the purchase but does not say which Shopify number it holds. A Shopify order has an internal ID, an order number and a name such as `#1001`. Compare one real order before you join GA4 data to an order export. If you send purchases from two systems, they must use the same one, or GA4 cannot tell that they are the same order.

## Consent

The app follows [Shopify's privacy settings](doc:shopify/setup/consent), not consent code in your theme. It reads Shopify's data sale setting to switch on restricted data processing. If your cookie banner does not report to Shopify's Customer Privacy API, the app does not know what the visitor chose.

## Why GA4 shows fewer orders than Shopify

Shopify records an order when it is processed. GA4 needs a browser to run the pixel afterwards. These orders never reach it:

- The visitor refused consent, or uses an ad blocker.
- The page that should send the event did not load. Shopify does not send `checkout_completed` later.
- The order never went through online checkout, such as draft orders and point of sale.

Use Shopify for how much you sold, and GA4 for where buyers came from.
