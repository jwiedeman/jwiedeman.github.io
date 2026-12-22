---
title: Events and parameters
summary: Every Pinterest standard event with its tag and API names and what each can be used for, plus the event data fields and account limits.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'add_payment_info AddPaymentInfo Track people who enter payment information, such as a credit card number. Conversion reporting'
      - 'app_install N/A Track people who install your app for the first time'
      - 'watch_video WatchVideo Track people who watch videos. Audience creation Conversion reporting'
      - 'Limit the name to 100 characters.'
      - 'You can custom-define up to 15 types of events for every advertiser ID.'
      - 'Make sure to map any custom event to a Pinterest standard event.'
      - 'which must include at least one of the following: em hashed_maids Pairing of client_ip_address and client_user_agent'
      - 'We only process the first 20 events in a batch.'
      - 'Batching event data up to the limit of 1000 per request'
      - 'removes duplicates within 48 hours'
      - 'Accepted as a string in the request and parsed into a double.'
      - 'Use only if you are a Pinterest integration partner.'
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'We only offer reporting on the value and order_quantity event data at this time.'
      - 'Any additional event data is available for audience targeting but is not available for conversion reporting.'
      - 'order_id X-15148 String Yes Yes'
      - 'USD GBP CAD EUR AUD or NZD Yes Yes'
      - 'lead_type Newsletter String Yes No'
      - "pintrk('track', 'pagevisit', {"
  - url: https://help.pinterest.com/en/business/article/add-event-codes
    quotes:
      - 'This id can be sent under any of the following field names, all case-sensitive: eventID event_id eid'
      - 'String (order_id is required for conversion analysis reporting)'
      - 'One of the following: AED, AMD, ARS, AUD, AZN'
      - 'When you provide a currency with your tag event, we’ll calculate the exchange rate to match your advertiser account currency.'
      - 'product_brand Parker line_items array, string'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'required: - action_source - event_id - event_name - event_time - user_data'
      - 'Sha256 hashes of user''s first name, in lowercase.'
      - 'Indicates the type of user, e.g. new to the business or a returning customer.'
      - 'Predicted lifetime value of user associated with the event.'
      - 'A field for arbitrarily structured data.'
      - 'external_measurement_id: description: Only use when instructed.'
      - 'Please do not use this unless specifically guided.'
      - 'The brand ID of a product.'
      - 'The ISO-4217 currency code. If not provided, we will default to the advertiser''s currency set during account creation.'
  - url: https://help.pinterest.com/en/business/article/ads-manager-entity-limits
    quotes:
      - '95% of advertisers fall into tier 1.'
      - 'Archived and paused entities are not included in the totals.'
      - 'Active ad accounts per advertiser 50'
      - 'Active Campaigns per advertiser 5000 Active Ad Groups per advertiser 5000 Active Ad Groups per campaign 100'
      - 'Active ads per advertiser 5000 Active ads per Ad Group 500'
      - 'Active keywords per Ad Group 20000'
  - url: https://help.pinterest.com/en/business/article/track-conversions-with-pinterest-tag
    quotes:
      - 'Below are the different conversions you can track'
      - 'Contact: Contact made through phone, email, chat or other methods'
      - 'they''ll be listed throughout the table along with the number of times they’ve happened during the selected timeframe'
order: 1
---

## Standard events

The last column is what Pinterest's API guide says each event can be used for.[^1] Do not read "Audiences" as "never reported": the help center lists every event below except the two app events among the conversions you can see in Ads Manager's Conversions table.[^6]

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
| `find_location` | `FindLocation` | Business location found | Audiences |
| `initiate_checkout` | `InitiateCheckout` | Checkout started, not finished | Reporting |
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

In code samples the tag guide mostly writes the names in lower case with no separators, such as `pagevisit`.[^2]

A custom event name may use letters, digits, `_` and `-`, and ignores case. The limit is [[fact:pinterest-ads#custom_event_limit]]. Map each one to a standard event.[^1]

## Tag event data

| Field | Type | Notes[^2][^3] |
|---|---|---|
| `event_id` | String | Deduplication ID. `eventID` and `eid` also work; all three are case-sensitive |
| `value` | Number | In conversion reports |
| `order_quantity` | Integer | In conversion reports |
| `currency` | String | Converted to your ad account's currency |
| `order_id` | String | Needed for "conversion analysis reporting" |
| `line_items` | Array | Each with `product_name`, `product_id`, `product_category`, `product_variant_id`, `product_variant`, `product_price`, `product_quantity`, `product_brand` |
| `promo_code` | String | |
| `property` | String | Brand or site, such as a store name |
| `search_query` | String | |
| `video_title` | String | |
| `lead_type` | String | |

Pinterest's pages disagree in two places. The tag guide names six currencies (USD, GBP, CAD, EUR, AUD, NZD),[^2] while the help center lists 70.[^3] And the guide says only `value` and `order_quantity` reach conversion reports, yet its own table also ticks `currency`, `order_id` and `product_id`.[^2] Send all five.

## Conversions API fields

**Event.** Required: `event_name`, `action_source` (`web`, `app_android`, `app_ios`, `offline`), `event_time`, `event_id` and `user_data`.[^4] Optional: `event_source_url`, `opt_out`, `partner_name`.[^1]

**`user_data`.** At least one of `em`, `hashed_maids`, or `client_ip_address` with `client_user_agent`.[^1]

- Hashed with SHA-256: `em`, `ph`, `fn`, `ln`, `ge` (`f`, `m`, `n`), `db`, `ct`, `st`, `zp`, `country`, `external_id`, `hashed_maids`[^1][^4]
- Not hashed: `client_ip_address`, `client_user_agent`, `click_id`[^1]
- `customer_type`: new or returning customer[^4]
- `partner_id`: an ID such as RampID, for Pinterest's integration partners only[^1]

**`custom_data`.** `currency`, `value`, `order_id`, `num_items`, `content_ids`, `content_name`, `content_category`, `content_brand`, `contents`, `search_string`, `opt_out_type`,[^1] `predicted_ltv` and `custom_fields`.[^4] Leave `np`, `external_measurement_id` and `external_measurement_vendor_id` out unless Pinterest tells you to send them.[^4] `value` is sent as a string.[^1] If you leave out `currency`, Pinterest assumes the ad account's currency.[^4]

**`contents` items.** `id`, `item_name`, `item_category`, `item_brand`, `item_price`, `quantity`,[^1] and `item_brand_id`.[^4]

**App.** `app_id`, `app_name`, `app_version`, `device_brand`, `device_carrier`, `device_model`, `device_type`, `language`, `os_version`, `wifi`.[^1]

## Limits

| Event limit | Value[^1] |
|---|---|
| Events per request | [[fact:pinterest-ads#capi_batch_limit]] |
| Test events processed per request | 20 |
| Deduplication window | [[fact:pinterest-ads#dedup_window]] |

Account limits depend on a tier set by ad spending. These are for tier 1, which covers 95 percent of advertisers. Paused and archived items do not count.[^5]

| Active items | Tier 1[^5] |
|---|---|
| Ad accounts per advertiser | 50 |
| Campaigns per advertiser | 5,000 |
| Ad groups per advertiser | 5,000 |
| Ad groups per campaign | 100 |
| Ads per advertiser | 5,000 |
| Ads per ad group | 500 |
| Keywords per ad group | 20,000 |
