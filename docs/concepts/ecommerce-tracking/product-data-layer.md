---
title: "Product data layer"
group: "Browsing"
order: 1
summary: "How to describe a product once, in one shape, so that every tag and every shopping event agrees on its ID, price and quantity."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "One of item_id or item_name is required."
      - "If a discount applies to the item, set price to the discounted unit price and specify the unit price discount in the discount parameter."
      - "The unit monetary discount value associated with the item."
      - "The item variant or unique code or description for additional item details/options."
      - "Set value to the sum of (price * quantity) for all items in items. Don't include shipping or tax."
      - "If you set value then currency is required for revenue metrics to be computed accurately."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "though providing both is recommended"
      - "if not set, quantity defaults to 1"
      - "The items array can include up to 200"
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "Product IDs associated with the event, such as SKUs"
      - "If product group IDs are being passed, then the value should be `product_group`"
      - "If no `content_type` is provided, Meta will match the event to every item that has the same ID, independent of its type."
  - url: https://raw.githubusercontent.com/google/data-layer-helper/master/README.md
    quotes:
      - "Array          | Array        | Recursively merge"
      - "Plain Object   | Other        | Overwrite existing value"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/item-scoped-ecommerce
    quotes:
      - "you can include up to 27 custom parameters in the items array"
      - "10 item-scoped custom dimensions for standard properties"
      - "25 item-scoped custom dimensions for Analytics 360 properties"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "Item parameters can have a maximum of 10 custom parameters."
      - "Parameter values including item parameter values must be 100 characters or fewer for a standard Google Analytics property, and 500 characters or fewer for a Google Analytics 360 property"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If you don't include a required parameter, you will still see the event and parameters in Google Analytics, but Analytics will treat the event as a custom event rather than an ecommerce event."
      - "If you've included an items array, you will see an additional tab for the items sent with the event."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm
    quotes:
      - "dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object."
---

Build one product object on the server and reuse it in every event from the first list view to the refund. Reports that join views to sales depend on the product carrying the same ID all the way through. The shape Google Analytics 4 uses is a sensible default, because most other tools need a subset of it.

```javascript
dataLayer.push({ ecommerce: null });
dataLayer.push({
  event: 'view_item',
  ecommerce: {
    currency: 'USD',
    value: 24.00,
    items: [{
      item_id: 'TOTE-01',
      item_name: 'Canvas tote',
      item_variant: 'Navy',
      item_category: 'Bags',
      price: 24.00,
      discount: 6.00,
      quantity: 1
    }]
  }
});
```

This is the page's side of the contract. The tag that reads it is covered in [Tag Manager's ecommerce setup](doc:google-tag-manager/setup/ecommerce), and general rules for the queue in [the data layer](doc:concepts/tracking/data-layers).

## Choose the ID first

GA4 needs `item_id` or `item_name` on each item,[^1] and Google recommends both.[^2] Names get edited, so treat the ID as the key and never build reports on names alone.

Decide between the parent product and the variant (one size and color) before launch. Ad platforms compare your ID with the one in the product catalog. Meta's `content_ids` takes product IDs such as SKUs, and `content_type` must say `product_group` when you send the ID of the group instead. Leave `content_type` out and Meta matches every item with that ID, whatever its type.[^3] If the catalog lists variants, a parent ID sent as `product` has nothing to match. A workable rule is to use the ID the catalog uses, and put the readable option in `item_variant`, which GA4 defines as a variant name, code or description.[^1]

## Prices are for one unit, after discount

| Field | Rule |
|---|---|
| `price` | What one unit costs now. If it is reduced, send the reduced price[^1] |
| `discount` | The amount of money taken off one unit[^1] |
| `quantity` | Units in this event. GA4 assumes 1 if it is missing[^2] |
| `value` | Sum of price times quantity for all items, without shipping or tax[^1] |
| `currency` | Required whenever `value` is sent[^1] |

Send prices as numbers. A formatted string such as `"$1,299.00"` means something different in each country, so format for display and keep the raw number for tracking. [Internal promotions](doc:concepts/ecommerce-tracking/promotion-tracking#split-an-order-discount-across-the-items) covers discounts on a whole order.

## Clear the old product before the next one

Google's data layer library merges arrays by default instead of replacing them. A plain value such as `null` does overwrite an object.[^4] If a list pushed twelve products and the next push holds one, the other eleven can stay behind and be sent with it. That is what the `ecommerce: null` line prevents, and Google's own Tag Manager samples include it.[^8] It matters most on [single-page sites](doc:concepts/tracking/spa-tracking), where the page never reloads.

## Limits

- One GA4 event holds up to 200 items.[^2]
- GA4 accepts up to 27 of your own fields per item from the tag. A standard property can report on 10 of them, and a 360 property on 25.[^5]
- Events sent from a server through the [Measurement Protocol](doc:google-analytics/setup/measurement-protocol) may carry only 10 custom fields per item, so an object that works in the browser can break the rules on the server. Item values there are limited to 100 characters on a standard property and 500 on 360.[^6]

## Check it

Open GA4's DebugView and click an event. An event with a missing required parameter still appears there, but GA4 treats it as a custom event, not an ecommerce one. So seeing the name is not enough: open the items tab[^7] and compare ID, price and quantity with the page. Test a product with a discount and one with variants, since those are where shapes drift apart.
