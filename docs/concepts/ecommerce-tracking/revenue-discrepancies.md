---
title: "Revenue that does not match"
group: "Buying"
order: 5
summary: "How to find out why analytics and the shop report different revenue: compare the same definition first, then match order by order."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - "If you set value then currency is required for revenue metrics to be computed accurately."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The sum of revenue from purchases minus refunded transaction revenue made in your app or site."
      - "Gross purchase revenue sums the revenue for these events: purchase"
      - "The number of times users completed a purchase."
  - url: https://woocommerce.com/document/woocommerce-analytics/
    quotes:
      - "Sale price of product(s) multiplied by quantity ordered. Does not include refunds, coupons, taxes, or shipping"
      - "Gross Sales – Returns – Coupons + Taxes + Shipping"
      - "Gross Sales – Returns – Coupons"
      - "By default, Pending payment, Cancelled and Failed order statuses are excluded while Processing, On hold, and Completed order statuses are included."
      - "The default date type is “Date Paid.”"
      - "With Date Paid selected, orders without a paid date are excluded from both reports."
  - url: https://docs.stripe.com/checkout/fulfillment
    quotes:
      - "You can’t rely on triggering fulfillment only from your checkout landing page"
      - "it's not guaranteed customers visit that page. For example, a customer can pay successfully and then lose their internet connection before your landing page loads."
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "However, for upsells and post purchases, the `checkout_completed` event is triggered on the first upsell offer page instead."
      - "The event isn't triggered again on the **Thank you** page."
      - "If the page where the event is supposed to be triggered fails to load, then the `checkout_completed` event isn't triggered at all."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "Google Analytics will only collect the first event and ignore the second event, even if you changed some of the values in the new event"
      - "Using both options will double count certain events"
  - url: https://experienceleague.adobe.com/en/docs/analytics/implementation/vars/page-vars/purchaseid
    quotes:
      - "expire after 37 months"
      - "If one visitor sets a given purchase ID, then a different visitor sets that same purchase ID a year later, the second purchase is de-duplicated."
      - "This variable can store a maximum of 20 bytes; values longer than 20 bytes are truncated."
      - "If this truncated value matches subsequent truncated values, those subsequent hits are de-duplicated."
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "Starting April 24, 2025, purchase values reported by Google tags loaded through the Google & YouTube app on Shopify have been updated to take discounts into account"
      - "The value of this string is USD by default if no currency has been set in the event data."
---

The shop's order system is right, and analytics is an incomplete copy of it. A tag in the browser cannot see every order, so the aim is not zero difference but one that is steady and explained. A gap that jumps from one week to the next means that something broke.

## First, compare the same thing

Much of the apparent error is two definitions. GA4's `value` is meant to be price times quantity, without shipping or tax.[^1] In WooCommerce's reports the nearest figure is not the headline one:

| Figure | Contains |
|---|---|
| WooCommerce **Gross sales**[^3] | Price times quantity, before coupons and refunds |
| WooCommerce **Net sales**[^3] | Gross sales minus returns and coupons |
| WooCommerce **Total sales**[^3] | Net sales plus taxes and shipping |
| GA4 **Gross purchase revenue**[^2] | The `value` of all purchases |
| GA4 **Purchase revenue**[^2] | The same minus refunds, if you [send refunds](doc:concepts/ecommerce-tracking/refund-tracking) |

So compare GA4's purchase revenue with net sales, and add returns back if you do not send refunds. Then line up three more settings:

- **Date.** WooCommerce reports by the date an order was paid unless you change it.[^3] The purchase event goes out when the confirmation page loads, which can be another day. Check that both tools use the same time zone.
- **Order status.** WooCommerce leaves out pending, failed and cancelled orders by default. Orders on hold are allowed in, but while reports go by the paid date, an order without one is missing.[^3] Analytics may have counted any of these at checkout.
- **Sales with no browser.** Phone orders, in-store sales and subscription renewals have no confirmation page. Leave them out of the comparison.

## Then match order by order

Totals hide errors that cancel out. Export a week of orders from the shop and the same week of `transaction_id` and revenue from analytics, and join them on the ID. Every row falls into one of four groups, and each has its own causes.

| Group | Look at |
|---|---|
| In the shop, not in analytics | Lost confirmation pages, blocked tags, refused consent |
| In analytics, not in the shop | Test orders, failed payments, a made-up ID |
| In both, more than once in analytics | Page reloads, two tags |
| In both, different amounts | Tax, shipping, discounts, currency, later edits |

GA4's reports can do for a quick look, but the [BigQuery export](doc:google-analytics/setup/bigquery-export) is better: it shows each event.

## Orders analytics never saw

A buyer can pay and lose the connection before the confirmation page loads. Stripe tells sellers not to rely on that page alone for fulfilling orders, for this very reason.[^4] Shopify's purchase event has the same weakness: if its page fails to load, the event is not sent at all.[^5] Payment methods that send people to another site or app give people one more place to drop out, so split the missing orders by payment method.

Split them by browser and country as well. A loss spread evenly points to [ad blockers](doc:concepts/tracking/ad-blocker-impact). One concentrated in Europe points to [consent](doc:concepts/consent-and-privacy/cookie-consent). One that is total for a single payment method is a bug you can fix. An event sent [from the server](doc:concepts/tracking/server-side-tracking) recovers the first kind of loss, but it is not a way around a refusal of consent.

## Orders counted twice

Each tool removes repeats by its own rule, so the same reload can double a sale in one and not in another:

- **GA4** keeps the first event with a given transaction ID and ignores the next one, even if its values changed. For purchases this [may apply per user](doc:concepts/tracking/duplicate-events#which-tools-remove-repeats), not across visitors. Running both the Google tag and Tag Manager will still double some events.[^6]
- **Adobe Analytics** ignores a repeated purchase ID from any visitor for 37 months. It also cuts IDs at 20 bytes, so long IDs that start alike are taken for the same order and real sales vanish.[^7]
- **Ad platforms** have their own settings. See [Google Ads](doc:google-ads/setup/track-events#stop-duplicate-conversions) and [Meta](doc:meta-ads/setup/deduplication).

Fix it at the source: have the server print the purchase event only the first time the confirmation page is shown. [Duplicate events](doc:concepts/tracking/duplicate-events) covers how to find the second copy.

## Amounts that differ

**Discounts.** A tag may send the price before the coupon. Google's own Shopify app did not take discounts into account in purchase values until 24 April 2025,[^8] so a comparison across that date shows a drop that is not real.

**Currency.** `value` and `currency` must describe the same money.[^1] A shop that charges in euros while the template says `USD` is wrong by the exchange rate on every order. In Google's Shopify app the currency is USD when the event data has none.[^8]

**Extras after checkout.** With Shopify's post-purchase offers, the purchase event is sent on the first offer page and not again afterward.[^5] Anything the customer then adds is missing from it.

**Edited orders.** An order changed later keeps its first value in GA4, because a corrected event with the same ID is ignored.[^6] For a reduction, send a [refund](doc:concepts/ecommerce-tracking/refund-tracking) of the difference.

## Keep watching the gap

Record the share of orders found in analytics each day and set an alert on a change, not on a level. There is no standard for an acceptable gap: it depends on how many of your visitors block tags or decline consent. Use the shop for finance, and analytics for the split between channels.
