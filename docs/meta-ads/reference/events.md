---
title: Standard events and parameters
summary: The 17 Meta Pixel standard events, from AddPaymentInfo to ViewContent, with when to send each, its parameters, and the action_source values for the Conversions API.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "Promoted Object custom_event_type value"
      - "| `AddPaymentInfo` | When payment information is added in the checkout flow."
      - "| `ViewContent` | A visit to a web page you care about"
      - "Required for Advantage+ catalog ads:&lt;br&gt;&lt;br&gt;`contents` or `content_ids`"
      - "Required for Advantage+ catalog ads:&lt;br&gt;&lt;br&gt;`contents`&lt;br&gt;"
      - "`currency` and `value`"
      - "`id` and `quantity` are the required fields."
      - "Meta will match the event to every item that has the same ID, independent of its type."
      - "Predicted lifetime value of a subscriber as defined by the advertiser"
      - "to show the status of the registration"
      - "You can include the following predefined object properties with any custom events, and any standard events that support them."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
    quotes:
      - "You can do this beyond the 17 standard events."
      - "Custom event names must be strings, and cannot exceed 50 characters in length."
      - "The maximum number of custom conversions per ad account is 100."
  - url: https://developers.facebook.com/docs/meta-pixel/get-started/
    quotes:
      - "It also automatically tracks a single `PageView` conversion"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
    quotes:
      - "This field allows you to specify where your conversions occurred."
      - "Conversion was made in person at your physical store."
      - "Conversion happened automatically, for example, a subscription renewal"
      - "Conversion was made from ads that click to Messenger, Instagram or WhatsApp."
      - "Conversion happened in a way that is not listed."
      - "**Required for app events**"
      - "The `event_source_url` is required for website events shared using the Conversions API."
      - "A map that includes additional business data about the event."
      - "The `event_time` can be up to 7 days before you send an event to Facebook."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/custom-data/
    quotes:
      - "Currency must be a valid [ISO 4217]"
      - "The order ID for this transaction as a string."
      - "Available fields: `id`, `quantity`, `item_price`, `delivery_category`."
      - "The margin value of a conversion event."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
    quotes:
      - "you should upload transactions within 62 days of the conversion"
      - "You can send up to 1,000 events in `data`."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "The `client_user_agent` is required for website events shared using the"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - "events are only deduplicated if they are received within 48 hours"
  - url: https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/
    quotes:
      - "total values for API fields are unaffected by the above changes and will continue to be available for up to 37 months"
  - url: https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/
    quotes:
      - "COMPLETE_REGISTRATION, CONTENT_VIEW, INITIATED_CHECKOUT, LEAD"
      - "CUSTOMIZE_PRODUCT, DONATE, FIND_LOCATION"
order: 1
---

The Meta Pixel has 17 standard events,[^2] such as `Purchase`, `Lead` and `AddToCart`. Only `Purchase` has parameters that are always required: `currency` and `value`.[^1] Catalog ads need [more](#standard-events).

Send them with `fbq('track', ...)` in the browser or as `event_name` in the [Conversions API](doc:meta-ads/setup/server-side). `PageView` is sent by the base code[^3] and is not in Meta's table[^1] of 17.[^2] Anything else is a custom event; see [Track events](doc:meta-ads/setup/track-events#custom-events).

## Standard events

From Meta's reference:[^1]

| Event | When | Parameters Meta lists | Optimization name |
|---|---|---|---|
| `AddPaymentInfo` | Payment details saved during checkout | `content_ids`, `contents`, `currency`, `value` | `ADD_PAYMENT_INFO` |
| `AddToCart` | Product added to cart | `content_ids`, `content_type`, `contents`, `currency`, `value` | `ADD_TO_CART` |
| `AddToWishlist` | Product added to a wishlist | `content_ids`, `contents`, `currency`, `value` | `ADD_TO_WISHLIST` |
| `CompleteRegistration` | Sign-up form completed | `currency`, `value` | `COMPLETE_REGISTRATION` |
| `Contact` | Visitor contacts you by phone, SMS, email or chat | none | `CONTACT` |
| `CustomizeProduct` | Product customized, such as a color chosen | none | `CUSTOMIZE_PRODUCT` |
| `Donate` | Donation made | none | `DONATE` |
| `FindLocation` | Store location searched, intending to visit | none | `FIND_LOCATION` |
| `InitiateCheckout` | Checkout started | `content_ids`, `contents`, `currency`, `num_items`, `value` | `INITIATED_CHECKOUT` |
| `Lead` | Sign-up completed, such as a lead form | `currency`, `value` | `LEAD` |
| `Purchase` | Order completed | `content_ids`, `content_type`, `contents`, `currency`, `num_items`, `value` | `PURCHASE` |
| `Schedule` | Appointment booked | none | `SCHEDULE` |
| `Search` | Search made | `content_ids`, `content_type`, `contents`, `currency`, `search_string`, `value` | `SEARCH` |
| `StartTrial` | Free trial started | `currency`, `predicted_ltv`, `value` | `START_TRIAL` |
| `SubmitApplication` | Application made for a product, service or program | none | `SUBMIT_APPLICATION` |
| `Subscribe` | Paid subscription started | `currency`, `predicted_ltv`, `value` | `SUBSCRIBE` |
| `ViewContent` | A page you care about viewed, such as a product page | `content_ids`, `content_type`, `contents`, `currency`, `value` | `CONTENT_VIEW` |

All parameters are optional except on `Purchase`, which requires `currency` and `value`.[^1] Catalog ads also need `contents` on `AddToCart`, and `contents` or `content_ids` on `Purchase`, `Search` and `ViewContent`.[^1] The optimization name is the `custom_event_type` used in the Marketing API. Meta's pixel page prints `INITIATE_CHECKOUT` and `VIEW_CONTENT` and leaves `Donate` blank;[^1] the table uses the values the Marketing API reference accepts.[^10]

## Parameters

The pixel's predefined parameters:[^1]

| Parameter | Type | Meaning |
|---|---|---|
| `value` | Number | What the action is worth to you |
| `currency` | String | ISO 4217 code,[^5] such as `USD` |
| `content_ids` | Array of strings or numbers | Product IDs, matching the catalog: `['ABC123', 'XYZ789']` |
| `contents` | Array of objects | Each needs `id` and `quantity`: `[{id: 'ABC123', quantity: 2}]` |
| `content_type` | String | `product` for product IDs, `product_group` for group IDs. Without it, Meta matches any item with that ID |
| `content_name` | String | Name of the page or product |
| `content_category` | String | Category of the page or product |
| `num_items` | Integer | Items in the cart at checkout |
| `predicted_ltv` | Number | Your predicted lifetime value of a subscriber |
| `search_string` | String | What was searched |
| `status` | Boolean | Registration status on `CompleteRegistration` |

Any of these can go on custom events too.[^1] In the Conversions API they sit in `custom_data`,[^4] which takes more: `order_id`, `net_revenue` (the margin on the sale), `item_price` inside `contents`, and sets of fields for travel, vehicles and property.[^5]

## action_source values

Every Conversions API event must say where it happened:[^4]

| Value | Where |
|---|---|
| `website` | Your website. Needs `event_source_url`[^4] and `client_user_agent`[^7] |
| `app` | Your mobile app. Needs `app_data` |
| `physical_store` | In person. Can be up to 62 days old[^6] |
| `phone_call` | By phone |
| `chat` | In a messaging app, SMS or online chat |
| `email` | Over email |
| `business_messaging` | From ads that click to Messenger, Instagram or WhatsApp |
| `system_generated` | Automatically, such as a subscription renewal |
| `other` | Anything else |

## Limits

| Limit | Value |
|---|---|
| Custom event name | [[fact:meta-ads#custom_event_name_length]][^2] |
| Custom conversions | [[fact:meta-ads#custom_conversions_limit]][^2] |
| Events per Conversions API request | [[fact:meta-ads#capi_batch_limit]][^6] |
| Oldest website event accepted | [[fact:meta-ads#capi_max_age]][^4] |
| Deduplication window | [[fact:meta-ads#dedup_window]][^8] |
| Ad reporting history (totals) | [[fact:meta-ads#insights_retention]][^9] |
