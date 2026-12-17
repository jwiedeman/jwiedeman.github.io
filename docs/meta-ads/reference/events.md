---
title: Events and parameters
summary: All 17 Meta standard events with their parameters, the parameter definitions, and the action_source values for the Conversions API.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/reference/
  - https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/custom-data/
order: 1
---

Send these with `fbq('track', ...)` in the browser or as `event_name` in the [Conversions API](doc:meta-ads/setup/server-side). `PageView` is sent by the base code and is not in Meta's table. Anything else is a custom event; see [Track events](doc:meta-ads/setup/track-events#custom-events).

## Standard events

| Event | When | Parameters Meta lists | Optimization name |
|---|---|---|---|
| `AddPaymentInfo` | Payment details saved during checkout | `content_ids`, `contents`, `currency`, `value` | `ADD_PAYMENT_INFO` |
| `AddToCart` | Product added to cart | `content_ids`, `content_type`, `contents`, `currency`, `value` | `ADD_TO_CART` |
| `AddToWishlist` | Product added to a wishlist | `content_ids`, `contents`, `currency`, `value` | `ADD_TO_WISHLIST` |
| `CompleteRegistration` | Sign-up form completed | `currency`, `value` | `COMPLETE_REGISTRATION` |
| `Contact` | Visitor contacts you by phone, SMS, email or chat | none | `CONTACT` |
| `CustomizeProduct` | Product customized, such as a color chosen | none | `CUSTOMIZE_PRODUCT` |
| `Donate` | Donation made | none | none listed |
| `FindLocation` | Store location searched, intending to visit | none | `FIND_LOCATION` |
| `InitiateCheckout` | Checkout started | `content_ids`, `contents`, `currency`, `num_items`, `value` | `INITIATE_CHECKOUT` |
| `Lead` | Lead submitted | `currency`, `value` | `LEAD` |
| `Purchase` | Order completed | `content_ids`, `content_type`, `contents`, `currency`, `num_items`, `value` | `PURCHASE` |
| `Schedule` | Appointment booked | none | `SCHEDULE` |
| `Search` | Search made | `content_ids`, `content_type`, `contents`, `currency`, `search_string`, `value` | `SEARCH` |
| `StartTrial` | Free trial started | `currency`, `predicted_ltv`, `value` | `START_TRIAL` |
| `SubmitApplication` | Application made for a product, service or program | none | `SUBMIT_APPLICATION` |
| `Subscribe` | Paid subscription started | `currency`, `predicted_ltv`, `value` | `SUBSCRIBE` |
| `ViewContent` | A page you care about viewed, such as a product page | `content_ids`, `content_type`, `contents`, `currency`, `value` | `VIEW_CONTENT` |

All parameters are optional except on `Purchase`, which requires `currency` and `value`. Catalog ads also need `contents` on `AddToCart`, and `contents` or `content_ids` on `Purchase`, `Search` and `ViewContent`. The optimization name is the `custom_event_type` used in the Marketing API.

## Parameters

| Parameter | Type | Meaning |
|---|---|---|
| `value` | Number | What the action is worth to you |
| `currency` | String | ISO 4217 code, such as `USD` |
| `content_ids` | Array of strings or numbers | Product IDs, matching the catalog: `['ABC123', 'XYZ789']` |
| `contents` | Array of objects | Each needs `id` and `quantity`: `[{id: 'ABC123', quantity: 2}]` |
| `content_type` | String | `product` for product IDs, `product_group` for group IDs. Without it, Meta matches any item with that ID |
| `content_name` | String | Name of the page or product |
| `content_category` | String | Category of the page or product |
| `num_items` | Integer | Items in the cart at checkout |
| `predicted_ltv` | Number | Your predicted lifetime value of a subscriber |
| `search_string` | String | What was searched |
| `status` | Boolean | Registration status on `CompleteRegistration` |

Any of these can go on custom events too. In the Conversions API they sit in `custom_data`.

## action_source values

Every Conversions API event must say where it happened.

| Value | Where |
|---|---|
| `website` | Your website. Needs `event_source_url` and `client_user_agent` |
| `app` | Your mobile app. Needs `app_data` |
| `physical_store` | In person. Can be up to 62 days old |
| `phone_call` | By phone |
| `chat` | In a messaging app, SMS or online chat |
| `email` | Over email |
| `business_messaging` | From ads that click to Messenger, Instagram or WhatsApp |
| `system_generated` | Automatically, such as a subscription renewal |
| `other` | Anything else |

## Limits

| Limit | Value |
|---|---|
| Custom event name | [[fact:meta-ads#custom_event_name_length]] |
| Custom conversions | [[fact:meta-ads#custom_conversions_limit]] |
| Events per Conversions API request | [[fact:meta-ads#capi_batch_limit]] |
| Oldest website event accepted | [[fact:meta-ads#capi_max_age]] |
| Deduplication window | [[fact:meta-ads#dedup_window]] |
| Ad reporting history (totals) | [[fact:meta-ads#insights_retention]] |
