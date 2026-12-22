---
title: "Events and parameters"
summary: "The event names shared by the Snap Pixel and Conversions API, and the parameters whose names differ between the two."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
    quotes:
      - "PURCHASE SAVE START_CHECKOUT ADD_CART VIEW_CONTENT ADD_BILLING SIGN_UP SEARCH PAGE_VIEW SUBSCRIBE AD_CLICK AD_VIEW COMPLETE_TUTORIAL LEVEL_COMPLETE INVITE LOGIN, SHARE RESERVE ACHIEVEMENT_UNLOCKED ADD_TO_WISHLIST SPENT_CREDITS RATE START_TRIAL LIST_VIEW APP_INSTALL APP_OPEN CUSTOM_EVENT_1"
      - "Subset of standard ISO 4217 code supported currencies"
      - "Suggested values to pass include: \"new\", \"returning\", or \"reactivated.\""
      - "Choose \"product\" for individual items or \"product_group\""
      - "Each object contains the following fields: id quantity Item_price delivery_category"
      - "The event_time cannot be more than 7 days in the past"
      - "This is the identifier associated with your Snapchat Lead Ad Do not hash"
      - "Plain text IDFV value."
      - "This is the predicted lifetime value of a conversion event"
      - "The subscription ID for the user who generated this event. Do not hash"
      - "loyalty card ID, first party cookie identifier, or some other identifier. Hashing recommended"
      - "This parameter is only for app events. It represents a unique application install id."
  - url: https://github.com/Snapchat/snapchat-google-tag-manager/blob/main/template.tpl
    quotes:
      - "\"displayName\": \"User Hashed Email (SHA-256)\""
      - "\"name\": \"user_hashed_phone_number\""
      - "\"value\": \"APP_OPEN\""
      - "\"value\": \"LEVEL_COMPLETE\""
      - "\"value\": \"CUSTOM_EVENT_5\""
      - "\"name\": \"user_phone_number\""
  - url: https://developers.snap.com/api/marketing-api/Ads-API/custom-conversions
    quotes:
      - "Custom Conversion rule keys match the Snap Pixel (SDK) parameter names."
      - "item_category\ncontent_category\nitem_category"
      - "item_id\ncontent_ids\nitem_ids"
      - "number_items\nnum_items\nnumber_items"
      - "price\nvalue (or contents[].item_price)\nprice"
      - "customer_status\nstatus\ncustomer_status"
      - "brand\nbrands\nbrands"
      - "delivery_method\ncontents[].delivery_category\ndelivery_method"
      - "page_url\nevent_source_url\npage_url"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
    quotes:
      - "Cross-channel dedup id\nclient_dedup_id\nevent_id (top-level)"
      - "transaction_id\norder_id (inside custom_data)"
      - "if Snap receives them within 48 hours of each other"
  - url: https://docs.tealium.com/client-side-tags/snap-pixel-tag/
    quotes:
      - "OPEN_APP\nTrack opening of application."
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/GetStarted
    quotes:
      - "You may send up to 2000 events per batch request"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Introduction
    quotes:
      - "maximum 37 days back to be eligible to be reported"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/OfflineEvents
    quotes:
      - "Hashed Mobile Advertising ID"
      - "API Warning - Old Timestamp\n62 days\nWarning issued (event still processed)"
order: 1
---

## Event names

Names are upper case. This is the Conversions API list,[^1] and Snap's own Google Tag Manager template offers the same names for the pixel.[^2]

| Group | Events |
|---|---|
| Shopping | `PAGE_VIEW`, `VIEW_CONTENT`, `LIST_VIEW`, `SEARCH`, `ADD_CART`, `ADD_TO_WISHLIST`, `SAVE`, `START_CHECKOUT`, `ADD_BILLING`, `PURCHASE` |
| Sign-up and subscription | `SIGN_UP`, `LOGIN`, `START_TRIAL`, `SUBSCRIBE` |
| Engagement | `SHARE`, `INVITE`, `RATE`, `RESERVE`, `AD_CLICK`, `AD_VIEW` |
| Apps and games | `APP_INSTALL`, `APP_OPEN`, `COMPLETE_TUTORIAL`, `LEVEL_COMPLETE`, `ACHIEVEMENT_UNLOCKED`, `SPENT_CREDITS` |
| Your own | `CUSTOM_EVENT_1` to `CUSTOM_EVENT_5` |

Some third-party tags use `OPEN_APP` where Snap uses `APP_OPEN`; Tealium's does.[^5]

## Same field, different names

| Meaning | Pixel (`snaptr`) | Conversions API |
|---|---|---|
| Deduplication ID | `client_dedup_id` | `event_id`, top level[^4] |
| Order number | `transaction_id` | `custom_data.order_id`[^4] |
| Value | `price` | `custom_data.value`[^3] |
| Item IDs | `item_ids` | `custom_data.content_ids`[^3] |
| Category | `item_category` | `custom_data.content_category`[^3] |
| Item count | `number_items` | `custom_data.num_items`[^3] |
| New or returning customer | `customer_status` | `custom_data.status`[^3] |
| Delivery method | `delivery_method` | `custom_data.contents[].delivery_category`[^3] |
| Page address | `page_url` | `event_source_url`, top level[^3] |
| Email | `user_email`, or `user_hashed_email`[^2] | `user_data.em`, hashed[^1] |
| Phone | `user_phone_number`, or `user_hashed_phone_number`[^2] | `user_data.ph`, hashed[^1] |

`currency`, `search_string`, `sign_up_method`, `brands` and `event_tag` are the same on both.[^3] Rules for custom conversions use the pixel's names even when the event came from the API, except that `item_ids` becomes `item_id` and `brands` becomes `brand`.[^3]

## Other Conversions API fields

All from Snap's parameter page.[^1]

In `custom_data`: `contents` (objects with `id`, `quantity`, `item_price`, `delivery_category`), `content_type` (`product` or `product_group`), `content_name`, `predicted_ltv`, `status` (`new`, `returning` or `reactivated`), `event_tag`, `custom_fields`, and travel fields for dynamic travel ads.

In `user_data`:

| Hash with SHA-256 | Send as is |
|---|---|
| `em`, `ph`, `fn`, `ln`, `ge`, `ct`, `st`, `zp`, `country` | `client_ip_address`, `client_user_agent`, `sc_click_id`, `sc_cookie1`, `madid`, `idfv`, `lead_id`, `subscription_id`, `download_id`, and for apps `anon_id` |

Hashing `external_id` is recommended, not required. For offline events, Snap's offline guide asks for a hashed `madid`,[^8] while the parameter page says not to hash it. `currency` accepts only a subset of ISO 4217 codes, listed on the same page.

## Limits

| Limit | Value |
|---|---|
| Events per request | [[fact:snapchat-ads#capi_batch_limit]][^6] |
| Deduplication window | [[fact:snapchat-ads#dedup_window]][^4] |
| Oldest event | 7 days on the parameter page,[^1] 37 days in the introduction,[^7] and only a warning after 62 days in the offline guide.[^8] [Treat 7 days as the limit](doc:snapchat-ads/setup/server-side#event-age) |
