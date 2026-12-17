---
title: Events and parameters
summary: Every Pinterest standard event with its tag and API names and what each can be used for, plus the event data fields.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
order: 1
---

## Standard events

| API name | Tag name | When | Used for |
|---|---|---|---|
| `add_payment_info` | `AddPaymentInfo` | Payment details entered | Reporting |
| `add_to_cart` | `AddToCart` | Item added to cart | Audiences, reporting |
| `add_to_wishlist` | `AddToWishList` | Item added to a wish list | Reporting |
| `app_install` | none | App installed or first opened | Audiences, reporting |
| `app_open` | none | App opened again | Audiences, reporting |
| `checkout` | `Checkout` | Purchase completed | Audiences, reporting |
| `contact` | `Contact` | Contact by phone, email or chat | Audiences |
| `customize_product` | `CustomizeProduct` | Product customized | Audiences |
| `find_location` | `FindLocation` | Store location found | Audiences |
| `initiate_checkout` | `InitiateCheckout` | Checkout started | Reporting |
| `lead` | `Lead` | Interest shown | Audiences, reporting |
| `page_visit` | `PageVisit` | Key page viewed, such as a product | Audiences, reporting |
| `schedule` | `Schedule` | Appointment booked | Audiences |
| `search` | `Search` | Search made | Audiences, reporting |
| `signup` | `SignUp` | Sign-up | Audiences, reporting |
| `start_trial` | `StartTrial` | Free trial started | Audiences |
| `submit_application` | `SubmitApplication` | Application submitted | Audiences |
| `subscribe` | `Subscribe` | Subscribed to updates | Reporting |
| `view_category` | `ViewCategory` | Category page viewed | Audiences, reporting |
| `view_content` | `ViewContent` | Content viewed | Reporting |
| `watch_video` | `WatchVideo` | Video watched | Audiences, reporting |

"Used for" is from Pinterest's API reference. The tag guide's own examples write names in lower case without separators (`addtocart`, `pagevisit`).

Custom events: letters, digits, `_` and `-`, up to 100 characters, case-insensitive. [[fact:pinterest-ads#custom_event_limit]] is the limit. Map each to a standard event.

## Tag event data

| Field | Type | Notes |
|---|---|---|
| `event_id` | String | Deduplication ID |
| `value` | Number | In conversion reports |
| `order_quantity` | Integer | In conversion reports |
| `currency` | String | `USD`, `GBP`, `CAD`, `EUR`, `AUD` or `NZD` per the tag guide |
| `order_id` | String | |
| `line_items` | Array | Each with `product_name`, `product_id`, `product_category`, `product_variant_id`, `product_variant`, `product_price`, `product_quantity`, `product_brand` |
| `promo_code` | String | |
| `property` | String | Brand or site, such as a store name |
| `search_query` | String | |
| `video_title` | String | |
| `lead_type` | String | |

## Conversions API fields

Top level: `event_name`, `action_source` (`web`, `app_android`, `app_ios`, `offline`), `event_time`, `event_id`, `event_source_url`, `opt_out`, `partner_name`.

`user_data`, at least one of hashed `em`, `hashed_maids`, or IP plus user agent: `em`, `ph`, `fn`, `ln`, `ge` (`f`, `m`, `n`), `db`, `ct`, `st`, `zp`, `country`, `external_id` (all SHA-256), `client_ip_address`, `client_user_agent`, `click_id` (not hashed).

`custom_data`: `currency`, `value`, `order_id`, `num_items`, `content_ids`, `contents`, `search_string`, `opt_out_type`, and others in Pinterest's reference.

App fields: `app_id`, `app_name`, `app_version`, `device_brand`, `device_carrier`, `device_model`, `device_type`, `language`, `os_version`, `wifi`.

## Limits

| Limit | Value |
|---|---|
| Events per request | [[fact:pinterest-ads#capi_batch_limit]] |
| Test events processed per request | 20 |
| Deduplication window | [[fact:pinterest-ads#dedup_window]] |
| Active ad accounts per advertiser | 50 (tier 1, which covers 95 percent of advertisers) |
| Active campaigns per advertiser | 5,000 (tier 1) |
