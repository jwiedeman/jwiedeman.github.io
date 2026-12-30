---
title: Google Analytics 4 on Shopify
summary: Use the Google & YouTube app. What it sends from Shopify, what it cannot do, and why its numbers differ from Shopify's.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "The Google & YouTube app helps automatically send important events and parameters for Google tags"
      - "the Google & YouTube app sends standard measurement events, such as session_start, user_engagement, and first_visit"
      - "When the listener for checkout_completed events is invoked"
      - "When the listener for page_viewed events is invoked"
      - "When the listener for product_viewed events is invoked"
      - "When the listener for product_added_to_cart events is invoked"
      - "The view_item_list event logs an instance where a customer visited a product collection index page"
      - "This parameter takes into account both item and order level discounts but does not include shipping charges and taxes"
      - "The value of this string is USD by default if no currency has been set in the event data"
      - "Starting April 24, 2025, purchase values reported by Google tags loaded through the Google & YouTube app on Shopify have been updated to take discounts into account"
      - "User data collection depends on consent and Google Analytics settings"
      - "you can use the shopify_event_name parameter to create filters within Google Analytics"
  - url: https://apps.shopify.com/google
    quotes:
      - "Free to install"
      - "Connect the full ecommerce journey with insights in Google Analytics"
  - url: https://analyzify.com/guidebooks/shopify-google-analytics/shopify-ga4-integration-methods
    quotes:
      - "No refunds. Refunded orders stay in GA4 revenue."
      - "No custom dimensions, so item-level details beyond GA4’s standard fields don’t become reportable."
      - "No data layer or Google Tag Manager support."
      - "you can’t change the item ID, the value calculation or which orders count"
      - "Follows Shopify’s customer privacy settings"
      - "Choose the option to set up Google Analytics only."
      - "Don’t run a storefront GA4 tag or a custom pixel for the same property alongside the app"
      - "Open GA4 DebugView (Admin > DebugView) and place a test order"
      - "GA4 DebugView and Realtime"
  - url: https://analyzify.com/hub/analyzify-vs-native-ga4-integration
    quotes:
      - "Since July 2026 the purchase event arrives server-side natively"
      - "If your feed is built on SKUs and your events send Shopify’s default IDs, your product-level reports stay empty"
  - url: https://stape.io/blog/shopify-google-analytics-4-tracking
    quotes:
      - "connect the Google account that has administrator access to your GA4 property"
      - "Remove storefront password protection before testing because GA4 cannot collect store events while the storefront is protected"
      - "Enhanced measurement and cross-domain measurement might not work correctly"
      - "Tag Assistant might not detect the tags loaded through the custom pixel"
  - url: https://analyzify.com/hub/google-warning-custom-pixels
    quotes:
      - "Running Google tags inside Shopify’s custom pixel feature is not a supported implementation"
      - "Google cannot guarantee the behavior of Google tags that are implemented using a custom pixel"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "If the page where the event is supposed to be triggered fails to load, then the checkout_completed event isn't triggered at all"
      - "for upsells and post purchases, the checkout_completed event is triggered on the first upsell offer page instead"
      - "The sum of all the prices of all the items in the checkout, including duties, taxes, and discounts"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_started
    quotes:
      - "For Checkout Extensibility, this event is triggered every time a customer enters checkout"
  - url: https://docs.getelevar.com/docs/how-to-disable-ga4-shopify-integration.md
    quotes:
      - "Locate your Google Analytics connection and click on the \"Disconnect\" button"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "The transaction_id parameter helps you avoid getting duplicate events for a purchase"
  - url: https://ppc.land/google-silently-routes-shopify-purchases-into-ga4-attribution-gaps-remain/
    quotes:
      - "Starting in July 2026, Google Analytics will automatically begin receiving events, such as purchases directly from Shopify's servers"
      - "they do not appear in GA4's DebugView or in Tag Assistant"
      - "GA4 matches transaction IDs from both the browser and the Shopify server"
      - "is not spelled out in the announcement materials"
  - url: https://ppc.land/shopify-ga4-tracking-gains-4-events-august-17-only-purchase-is-server-side/
    quotes:
      - "The Google & YouTube app begins sending view_item_list, remove_from_cart, view_cart and add_shipping_info to Google Analytics"
      - "Only the purchase is server-side"
      - "Subscriptions and post-purchase upsells remain absent from the event set"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/page_viewed
    quotes:
      - "This event is available on the online store, Checkout, Order status and Customer Account pages"
---

Use the **Google & YouTube** app. It is free to install[^2] and sends checkout and purchase events by itself.[^1] A GA4 tag in the [theme](doc:google-analytics/setup/install) misses checkout, because checkout does not use the theme.[^7]

| Setup | Storefront | Checkout and purchase | What you give up |
|---|---|---|---|
| Google & YouTube app | Yes | Yes[^1] | Control over what is sent[^3] |
| Google tag in the theme | Yes | No[^7] | Every purchase |
| Google tag in a custom pixel | Yes | Yes[^14] | [Google's support](#what-breaks-in-a-custom-pixel) |

## Set it up

These steps come from two tracking vendors, Stape and Analyzify.

1. Install **Google & YouTube** from the Shopify App Store.
2. Connect a Google account with administrator access to the GA4 property.[^5]
3. Choose the option for Google Analytics only, unless you also want ads or product listings.[^3] Pick the property and connect it.
4. [Remove the old tags](#events-counted-twice).
5. Take the password off the store before you test. GA4 collects nothing while it is on.[^5]

## What it sends

| GA4 event | Shopify event Google names as the trigger |
|---|---|
| `page_view` | `page_viewed` |
| `view_item_list` | None named. Sent on collection pages |
| `view_item` | `product_viewed` |
| `search` | `search_submitted` |
| `add_to_cart` | `product_added_to_cart` |
| `remove_from_cart` | None named |
| `view_cart` | None named |
| `begin_checkout` | `checkout_started` |
| `add_shipping_info` | None named. Only in checkouts that use Checkout Extensibility |
| `add_payment_info` | `payment_info_submitted` |
| `purchase` | `checkout_completed` |

The list is Google's.[^1] The app also sends GA4's basic events, such as `session_start` and `first_visit`. Every event in the table carries `shopify_event_name`, which you can use to filter the app's data inside GA4.[^1]

Four of them are new: `view_item_list`, `view_cart`, `remove_from_cart` and `add_shipping_info`. Google's email to merchants, reported by the trade site PPC Land, gave August 17, 2026 as the start date.[^13] Older guides say that they are missing. If you added them yourself, they now arrive twice.

There is no `refund` event. A refunded order stays in GA4 revenue.[^3]

## What the app cannot do

According to Analyzify, which sells a competing app:[^3]

- No custom dimensions.
- No data layer and no [Google Tag Manager](doc:shopify/with/google-tag-manager).
- No choice of item ID, of how the value is worked out, or of which orders count.

The fixed item ID matters if you advertise products. When your Merchant Center feed uses SKUs and the events carry Shopify's default IDs, product-level reports stay empty.[^4]

## What breaks in a custom pixel

Google told merchants that running its tags in a custom pixel "is not a supported implementation" and that it cannot guarantee how they behave there, as [quoted by Analyzify](https://analyzify.com/hub/google-warning-custom-pixels).[^6] Stape reports that enhanced measurement and cross-domain measurement might not work correctly, and that Tag Assistant might not find the tag.[^5] The cause is [Shopify's sandbox](doc:shopify/setup/add-scripts#what-the-sandbox-breaks).

Choose this only if you must have your own parameters on purchases.

## Events counted twice

Do not run a theme tag or a custom pixel for the same property alongside the app.[^3] Look in all of these places:

1. **Theme code.** Search `layout/theme.liquid` and the snippets for `gtag/js`, `G-` and `GTM-`.
2. **[[fact:shopify#customer_events_path]] → Custom pixels.** Open any you do not recognise.
3. **Google Tag Manager**, if a container with GA4 tags is in the theme.
4. **Other apps** that send to GA4.

To keep another setup instead, open the app's settings, find Google Analytics among the connected services and click **Disconnect**.[^10]

To test, place one order and look for one `purchase` in GA4's DebugView or realtime report.[^3] An analyst quoted by PPC Land says that the copy Shopify's server sends does not appear in DebugView.[^12] Check the next day that the order was counted once.

`begin_checkout` is different. Shopify sends `checkout_started` every time a customer enters checkout,[^9] so someone who goes back to the cart and returns is counted again. That is not a duplicate tag.

## Values that do not match

The app's `purchase` value has item and order discounts taken off and leaves out shipping and tax.[^1] A custom pixel that sends Shopify's `totalPrice` includes duties and taxes.[^8] Changing from one to the other moves revenue in GA4 with no change in sales.

- **A drop on April 24, 2025.** The app began subtracting discounts from the purchase value that day.[^1]
- **US dollars in a store that sells in another currency.** The app sends `USD` when an event has no currency.[^1]
- **Upsells missing.** With an offer after payment, Shopify's event fires on the first offer page, not on the thank you page.[^8] Anything accepted later is not in it. The founder of Littledata, a competing app, also lists upsells and subscriptions as missing from the app's events.[^13]

### Reconcile one discounted order

Suppose the customer bought two $25 shirts, received $10 off the pair and used a $5 order coupon. Shipping was $6 and tax was $3. Assume all amounts are in USD and the discounts stack.

| Amount | Calculation | Where to compare it |
|---|---|---|
| $50 | 2 × $25 | Merchandise before discounts |
| $40 | $50 less the $10 line discount | [Custom pixel line total](doc:shopify/with/google-tag-manager#check-a-discounted-line) before allocating the order coupon |
| $35 | $40 less the $5 order coupon | Purchase value expected from the Google & YouTube app[^1] |
| $44 | $35 plus $6 shipping and $3 tax | Customer's payment |

In this example, a $9 difference between the payment and the app's purchase value is fully explained by shipping and tax. A $5 difference between the item total and purchase value points to the coupon. Check those amounts before investigating a missing event.

## Order IDs

Google lists `transaction_id` on the purchase but does not say which Shopify number it holds.[^1] Compare one known order before joining GA4 data to an order export. Keep the original strings, including any prefix and leading zeros, until you know which field matches.

If you are replacing a custom pixel with the app, compare the ID format used by each integration. For example, `#1042` and `1042` look related to a person but are different strings. GA4 uses this ID to avoid counting a purchase twice,[^11] so two systems that both report orders must send exactly the same one. Check for [overlapping integrations](#events-counted-twice) before switching.

## Consent

The app follows [Shopify's customer privacy settings](doc:shopify/setup/consent),[^3] not consent code in your theme. Whether names, emails and phone numbers are collected depends on consent and on your Google Analytics settings.[^1]

Whether a refusal also stops the purchase that Shopify's server sends is unclear. PPC Land found that Google's announcement does not say.[^12]

## Why GA4 shows fewer orders than Shopify

- The visitor refused consent, or blocks trackers.
- The page that should send the event did not load. Shopify then never sends `checkout_completed`.[^8]
- The order was not made on the website, such as a sale in a shop, so there was no browser event to send.

Blocked and failed browser events matter less than they did. Since July 2026 Shopify's servers also send the purchase to GA4 for stores that have the app, according to PPC Land, which quotes Google's email to merchants.[^12] GA4 drops the second copy by its transaction ID.[^12] Only the purchase takes this route,[^13] so an order can be counted without the visit or campaign that led to it. Google's event reference still describes only the browser event.[^1] Compare a day of orders in both systems.

Use Shopify for how much you sold, and GA4 for where buyers came from.
