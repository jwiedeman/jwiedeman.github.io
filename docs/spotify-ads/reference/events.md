---
title: Events and parameters
summary: The Spotify Pixel's event calls, their Conversions API names, and every standard parameter with its type.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/about-conversion-event-types-US?language=en_US
  - https://adshelp.spotify.com/s/article/About-Parameters-US?language=en_US
  - https://developer.spotify.com/documentation/ads-api/guides
order: 1
---

## Events

| Event | Pixel call | Conversions API `event_name` |
|---|---|---|
| Page View | `view` | `VIEW` |
| View Product | `product` | `PRODUCT` |
| Lead | `lead` | `LEAD` |
| Sign Up | `signup` | `SIGN_UP` |
| Add to Cart | `addtocart` | `ADD_TO_CART` |
| Start Checkout | `checkout` | `CHECK_OUT` |
| Purchase | `purchase` | `PURCHASE` |
| Custom Event 1 to 5 | `custom_event_1` … `custom_event_5` | `CUSTOM_EVENT_1` … `CUSTOM_EVENT_5` |

## Pixel parameters

Spotify marks these as beta.

| Parameter | Type | Use |
|---|---|---|
| `value` | number | Worth of the order or lead, such as `133.55`. Needs `currency` |
| `currency` | string | Currency code, such as `USD` |
| `quantity` | integer | Items added or bought |
| `product_id` | string | Your product ID |
| `product_name` | string | Product or page name |
| `product_type` | string | Product category |
| `product_vendor` | string | Brand or seller |
| `variant_id`, `variant_name` | string | Product variant |
| `category`, `type` | string | Free fields for lead events |
| `is_new_customer` | boolean | New to your site |
| `discount_code` | string | Promo code used |
| `line_items` | list | Per-item details such as value and quantity |
| `event_id` | string | Your ID for the event, for deduplication with the Conversions API |

Spotify's parameter page gives no length or count limits.

## Conversions API fields

| Field | Required | Notes |
|---|---|---|
| `capi_connection_id` | Yes | UUID of the data source |
| `event_name` | Yes | From the table above |
| `event_id` | Yes | Unique per event; match the pixel's `event_id` for deduplication |
| `event_time` | Yes | ISO 8601, UTC recommended |
| `user_data` | Yes | At least one of `ip_address`, `device_id`, `hashed_emails`, `hashed_phone_number`. Emails and phone numbers SHA-256 after trimming and lowercasing |
| `event_details` | No | `currency`, `amount`, `content_category`, `content_name` |
| `event_source_url` | No | Must start with `http://` or `https://` |
| `action_source` | No | `WEB`, `APP` or `OFFLINE` |
| `opt_out_targeting` | No | `true` to use the event for attribution only, not retargeting |
