---
title: "Refunds"
group: "Buying"
order: 4
summary: "How to send full and partial refunds to analytics and ad platforms, which amount to send, and what a late refund does to your reports."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "This event signifies when one or more items is refunded to a user."
      - "We recommend that you include item information in your refund event to see item-level refund metrics in Analytics."
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - "The unique identifier of a transaction."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The sum of revenue from purchases minus refunded transaction revenue made in your app or site."
      - "Gross item revenue does not include refunds."
      - "The number of times users completed a purchase."
      - "Transaction events are in_app_purchase, ecommerce_purchase, purchase, app_store_subscription_renew, app_store_subscription_convert, and refund."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "client_id in the JSON body to identify the user instance"
      - "send the request with the matching session_id within 24 hours of the session start"
      - "Events and user properties can be backdated up to 72 hours."
      - "Measurement Protocol accepts the event or user property but overrides its timestamp to 72 hours ago"
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "The Google & YouTube app helps automatically send important events and parameters for Google tags. These events and parameters are mapped from Shopify's standard events."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If the same ecommerce event is triggered twice with the same transaction ID, Google Analytics will only collect the first event and ignore the second event"
  - url: https://www.legislation.gov.uk/uksi/2013/3134/regulation/34
    quotes:
      - "The trader must reimburse any payment for delivery received from the consumer, unless the consumer expressly chose a kind of delivery costing more than the least expensive"
      - "up to the amount the consumer would have paid if the consumer had chosen the least expensive"
  - url: https://shopify.dev/docs/api/admin-graphql/latest/objects/Refund
    quotes:
      - "The existence of a `Refund` object doesn't guarantee that the money has been returned to the customer."
  - url: https://woocommerce.com/document/woocommerce-refunds/
    quotes:
      - "Manual refunds record the order as refunded in your store, but you will still need to manually return the money to the customer."
  - url: https://woocommerce.com/document/woocommerce-analytics/
    quotes:
      - "Refunds appear as a negative number on the date that the return occurred (not the date the order was placed)."
  - url: https://docs.stripe.com/disputes/how-disputes-work
    quotes:
      - "the card network reverses the disputed amount"
      - "This reversal is called a chargeback and is different from a refund you issue yourself."
      - "decides whether to return the disputed amount"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments
    quotes:
      - "Conversions reported to Google Ads can be adjusted later using the Google Ads API."
      - "Adjustments work with gclids and gbraids but not wbraids, and require order_id for WEBPAGE type or when the original conversion had an order_id."
      - "RETRACTION to remove the previous conversion"
      - "Sets adjusted value for adjustment type RESTATEMENT."
---

A refund happens in a back office, days after the sale, when the customer's browser is long gone. So no tag on your pages will see it. Your server has to send it, and it can do that only if you stored the right IDs with the order.

## Is it worth sending?

Not always. For profit, use the shop's own reports, which already contain refunds. Send refunds to analytics when they would change a marketing decision: when some campaigns, products or sizes come back far more than others. If returns are rare and evenly spread, skip the work and remember that analytics shows sales before returns.

Check what your shop does first. Google's Shopify app, for example, sends events mapped from Shopify's standard browser events,[^4] and [none of them is a refund](doc:shopify/with/google-analytics#what-it-sends).

## Save these with every order

- **The order ID you sent as `transaction_id`.** The refund carries the same one.[^1]
- **The analytics client ID.** GA4 uses it to identify the person when a server sends the event.[^3]
- **The product IDs and prices as sent.** Without the items you get a refund total but no refunds by product.[^1]
- **The ad click ID,** if you plan to correct Google Ads.

The request itself is described under [Measurement Protocol](doc:google-analytics/setup/measurement-protocol).

## Send the amount in the same terms as the sale

GA4 wants the refund's `value` to be the price times quantity of the returned items, with shipping and tax in their own fields.[^1] The sum that left your bank account usually includes both, so do not copy it into `value`.

Delivery needs its own decision, because the law may make you return it. In the UK, a consumer who uses the right to cancel an online order gets back the delivery charge too, up to the price of the cheapest common delivery you offered (Consumer Contracts Regulations 2013, regulation 34).[^6] Put that part in `shipping`.

| Case | Send |
|---|---|
| Whole order returned | All items, their full value, plus shipping and tax if returned |
| One item of three | That item with the quantity returned, and its value |
| Goodwill credit, nothing returned | The amount, without items. It will be missing from product reports |
| Exchange | Usually nothing, if no money moves |

## Test partial refunds before trusting them

Two returns from one order are two refund events with one order ID. Google's validation guide says that when the same ecommerce event arrives twice with the same transaction ID, only the first is collected, even if the values changed.[^5] The guide makes no exception for refunds. Send two partial refunds for a test order and see whether both appear. If the second is lost, choose between sending one combined refund after the return period ends and accepting the gap.

## What happens to the reports

GA4's **Purchase revenue** is purchases minus refunds, while **Gross item revenue** leaves refunds out.[^2] Its **Transactions** metric counts refund events along with purchases,[^2] so sending refunds can raise the number of transactions. Count purchases with **Ecommerce purchases** instead.[^2]

**Refunds land near the day they are sent.** You can date an event back by at most 72 hours, and GA4 moves anything older to 72 hours ago by default.[^3] A mid-January return therefore lowers January, not the December in which the item was sold. WooCommerce's own reports also show refunds on the date of the return.[^9] To judge a December campaign fairly, join refunds to orders by order ID in the [BigQuery export](doc:google-analytics/setup/bigquery-export) or your own database.

**The campaign is usually lost.** A server event takes on the source and campaign of a visit only if it is sent with that session's ID within 24 hours of the session start.[^3] Most refunds come later, so do not expect GA4's session-based channel reports to charge them to the right campaign.

## Trigger on money, not on a status

An order marked "refunded" may not have been paid back. A WooCommerce manual refund only records it,[^8] and Shopify says that a refund record does not guarantee the money has been returned.[^7] Send the event once the payment is confirmed, or accept that the two will drift.

A chargeback is not a refund: the card network takes the money back, and the bank may later return it to you if you win the dispute.[^10] If you send chargebacks, wait for the final decision.

## Correct the ad platforms separately

A refund in GA4 does not mean that the ad platform's own tag has forgotten the sale. Google Ads lets you adjust a recorded conversion through its API, either removing it or changing its value. The order ID must have been sent with the original conversion if you count web page conversions.[^11] That is worth doing if you bid on value, since bidding will otherwise keep chasing buyers who send things back.
