---
title: Track conversions and events
summary: Send order_id, value, currency and up to ten td fields with the universal pixel's event call, or add an event tracker ID to send named events such as purchase with item details.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'The revenue value with a period (not a comma) as a decimal point.'
      - 'If revenue is passed, it will be available in all reports.'
      - 'Revenue is calculated based on the advertiser''s currency, not the code passed by the tag.'
      - 'The maximum number of characters stored for the td dynamic parameter values is 64. Longer values are logged but truncated in reports.'
      - 'retargeting based on the provided values using dynamic parameter rules'
      - 'If these parameters are not set, JavaScript cannot resolve them and the script will fail before sending the pixel event.'
      - 'pixelIds: ["EVENT_TRACKING_TAG_ID_PLACEHOLDER", "UPIXEL_ID_PLACEHOLDER"]'
      - '"event_name": "purchase"'
      - 'To implement dwell time, run the event code within a timeout function'
      - '"order_id": "ORDER_ID_PLACEHOLDER"'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsEventsUniversalPixelAdvertiser
    quotes:
      - 'Tracks all page visits; powers URL-based site-visit attribution and segments'
      - 'Only on designated conversion actions (potentially multiple actions per page)'
      - 'Use your advertiser ID for combined upixel and RT CAPI implementations.'
      - 'You can map one page view and one user-interaction event to the same user per call, but not two of the same type.'
      - 'you will not have conversion event measurement for specific user actions'
      - 'Identifier required Upixel ID Event tracker ID'
  - url: https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
    quotes:
      - 'The Events Tracking tab is available only if you have a merchant ID.'
      - 'In the left navigation, select Libraries, and then select Advertiser Data.'
      - 'On the right, click Export Code to download and save the tag code'
      - 'If you require event values not listed in the table, you can create them in the Platform UI'
      - 'use the Universal pixel with dynamic parameters'
      - 'ttdConversionEvents("init", { merchantId: 12345, pixelIds: ["ab1c2de"] });'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
    quotes:
      - 'you must include the quantity and item price for each item'
      - 'we calculate the revenue by multiplying them together'
      - 'any advertiser who wants to catalog multiple items can use the Real-Time Conversion Events API'
      - 'A merchant ID is required only for advertisers who want to use a product catalog.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
    quotes:
      - 'the item-based mapping will overwrite your td1-td10 values on any rule-matched copies'
      - 'td1 event_name td2 items.item_code td3 items.qty td4 items.price td5 items.name'
      - 'td8 items.cat td9 N/A td10 adid_type'
order: 2
---

There are two ways to record a conversion, and one call can do both.

| | URL mapping | Event mapping |
|---|---|---|
| What decides | The page address | An `event_name` in your code |
| ID needed | Universal pixel ID | Event tracker ID[^2] |
| Fires | On every page load[^2] | On chosen actions, several per page if needed[^2] |

With only the universal pixel ID you get visits and URL-based attribution, but no measurement of specific actions.[^2] If your "thank you" page has its own address, URL mapping may be enough.

## Add order values to the universal pixel

On the confirmation page, add fields to the `event` call from [install](doc:the-trade-desk/setup/install):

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

Not run against a live account.

- `value` needs a dot, not a comma, as the decimal point.[^1]
- `currency` is not used to convert revenue. The Trade Desk reads `value` in the advertiser's own currency.[^1] If you sell in several currencies, convert before you send.
- `td1` to `td10` are yours to use in reports, attribution and audience rules. Reports cut values after [[fact:the-trade-desk#td_value_length]].[^1]
- If a field takes a JavaScript variable, define it first. An undefined variable stops the whole script and no event is sent.[^1]

## Send named events

You need an event tracker ID. In the platform, open **Libraries → Advertiser Data → Events Tracking** and click **Export Code**. The tab appears only if you have a merchant ID.[^3] A merchant ID is required only for product catalogs,[^4] so if you do not have one, ask your technical account manager for a tracker under your advertiser ID. The guides disagree here: the item-level tag guide tells advertisers without a product catalog to use the universal pixel with `td` fields instead.[^3]

Pass both IDs together, and add both to the `init` call too:

```javascript
ttdConversionEvents("event", {
  advertiserId: "ADVERTISER_ID",
  pixelIds: ["EVENT_TRACKER_ID", "UPIXEL_ID"],
  event_name: "purchase",
  order_id: "ORDER-12345",
  value: 29.98,
  currency: "USD",
  items: [
    { item_code: "SKU-1", name: "Blue T-Shirt", qty: 1, price: 19.99, cat: "Clothes" },
    { item_code: "SKU-2", name: "Blue Shorts",  qty: 1, price: 9.99,  cat: "Clothes" }
  ]
});
```

This follows The Trade Desk's combined example.[^1] Not run against a live account. A tag that uses only an event tracker with a product catalog takes `merchantId` in place of `advertiserId`.[^3]

- Send `qty` and `price` on every item. Item revenue is the two multiplied together.[^4]
- One call can hold one page view and one action, not two actions.[^2] Send a second call for the second action.
- Use a name from the [events reference](doc:the-trade-desk/reference/events), or create your own in the platform first.[^3]

## Do not mix items and td fields

If you send `items`, The Trade Desk fills the `td` fields itself on the copies it makes for rules: `td1` becomes the event name, `td2` the item code, `td3` the quantity, `td4` the price, `td5` the item name, `td8` the category and `td10` the ID type. Your own values are overwritten on those copies.[^5] A rule that looks for your promo code in `td1` will then never match.

## Fire an event later

To count only visitors who stay for 10 seconds, put the `event` call in a `setTimeout` and leave `init` where it is.[^1]
