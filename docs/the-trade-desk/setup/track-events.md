---
title: Track conversions and events
summary: Add order_id, value, currency and up to ten td parameters to the universal pixel event call, or send named events such as purchase and addtocart with item details.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
order: 2
---

There are two ways to say what happened.

- **URL mapping.** The page address decides the conversion. A thank-you page mapped as "purchase" is a purchase. This is how the universal pixel works by default.
- **Event mapping.** Your code names the event, such as `purchase` or `addtocart`. This needs an event tracker in the platform and suits shops with product catalogs.

## Add values to the universal pixel

Pass extra fields in the `event` call on the confirmation page:

```javascript
ttdConversionEvents("event", {
  advertiserId: "ADVERTISER_ID",
  pixelIds: ["UPIXEL_ID"],
  order_id: "ORDER-12345",
  value: 12.99,
  currency: "USD",
  td1: "new_customer"
});
```

Not run. Placeholders in capitals.

| Field | Meaning |
|---|---|
| `order_id` | Your order number |
| `value` | Revenue, with a dot as the decimal point. Appears in all reports once sent |
| `currency` | ISO 4217 code. Reports convert to the advertiser's currency regardless |
| `td1` to `td10` | Your own values for reporting, attribution rules and audience rules. Only the first [[fact:the-trade-desk#td_value_length]] are stored for reports |
| `data_processing_option` | Opt-out signal for US state privacy laws. See [consent](doc:the-trade-desk/setup/consent) |

To fire a conversion later than page load, for example after 10 seconds on the page, call `ttdConversionEvents("event", {...})` inside a timer.

## Send named events

With an event tracker, send `event_name` and, for purchases, `items`:

```javascript
ttdConversionEvents("event", {
  merchantId: 12345,
  pixelIds: ["EVENT_TRACKER_ID"],
  event_name: "purchase",
  order_id: "ORDER-12345",
  value: 29.98,
  currency: "USD",
  items: [
    { item_code: "SKU-1", name: "Blue T-Shirt", qty: 1, price: 19.99, cat: "124" }
  ]
});
```

Not run. The init call for this tag uses `merchantId` instead of `advertiserId`. Revenue for item events is calculated as quantity times price, so send both on every item.

The full list of predefined event names is in the [events reference](doc:the-trade-desk/reference/events). Names not on the list must be defined in the platform first.

If you send `items`, the platform fills `td1` to `td10` from item fields itself and overwrites any you set, on rule-matched copies of the event. Do not send both unless your account manager confirms it.
