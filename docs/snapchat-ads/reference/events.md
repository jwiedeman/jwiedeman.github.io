---
title: Events and parameters
summary: Every event name the Snap Pixel and Conversions API accept, and the parameter names on each side, which differ between the pixel and the API.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.snap.com/api/marketing-api/Conversions-API/Parameters
  - https://developers.snap.com/api/marketing-api/Conversions-API/Deduplication
  - https://docs.tealium.com/client-side-tags/snap-pixel-tag/
order: 1
---

## Event names

Snap uses upper-case names on both the pixel and the API.

| Group | Events |
|---|---|
| Shopping | `PAGE_VIEW`, `VIEW_CONTENT`, `LIST_VIEW`, `SEARCH`, `ADD_CART`, `ADD_TO_WISHLIST`, `SAVE`, `START_CHECKOUT`, `ADD_BILLING`, `PURCHASE` |
| Sign-up and subscription | `SIGN_UP`, `LOGIN`, `START_TRIAL`, `SUBSCRIBE` |
| Engagement | `SHARE`, `INVITE`, `RATE`, `RESERVE`, `AD_CLICK`, `AD_VIEW` |
| Apps and games | `APP_INSTALL`, `APP_OPEN`, `COMPLETE_TUTORIAL`, `LEVEL_COMPLETE`, `ACHIEVEMENT_UNLOCKED`, `SPENT_CREDITS` |
| Your own | `CUSTOM_EVENT_1` to `CUSTOM_EVENT_5` |

This is the Conversions API list. The Tealium guide to the pixel lists `OPEN_APP` where the API says `APP_OPEN`, and does not list `APP_INSTALL` or `LEVEL_COMPLETE`, which are app events. Dynamic ads need `PAGE_VIEW`, `VIEW_CONTENT`, `ADD_CART` and `PURCHASE` with item IDs or a category.

## Same field, different names

| Meaning | Pixel (`snaptr`) | Conversions API |
|---|---|---|
| Deduplication ID | `client_dedup_id` | `event_id` |
| Order number | `transaction_id` | `custom_data.order_id` |
| Value | `price` | `custom_data.value` |
| Item IDs | `item_ids` | `custom_data.content_ids` |
| Category | `item_category` | `custom_data.content_category` |
| Item count | `number_items` | `custom_data.num_items` |
| Search text | `search_string` | `custom_data.search_string` |
| Email | `user_email` or `user_hashed_email` | `user_data.em`, hashed |
| Phone | `user_phone_number` or `user_hashed_phone_number` | `user_data.ph`, hashed |

`currency` is the same on both. Snap's deduplication guide pairs the ID, order and category fields explicitly; the other rows are our mapping by meaning, from Snap's parameter list and the Tealium pixel guide.

## Other Conversions API fields

In `custom_data`: `contents` (objects with `id`, `quantity`, `item_price`), `content_type` (`product` or `product_group`), `content_name`, `predicted_ltv`, `status` (`new`, `returning`, `reactivated`), `event_tag`, and travel fields for dynamic travel ads.

In `user_data`: `fn`, `ln`, `ge`, `ct`, `st`, `zp`, `country` (all hashed), `external_id` (hashing recommended), `client_ip_address`, `client_user_agent`, `sc_click_id`, `sc_cookie1`, `madid`, `idfv`, `anon_id`, `lead_id` (not hashed).

`currency` accepts a fixed subset of ISO 4217 codes; Snap's parameter page lists them.

## Limits

| Limit | Value |
|---|---|
| Events per request | [[fact:snapchat-ads#capi_batch_limit]] |
| Deduplication window | [[fact:snapchat-ads#dedup_window]] |
| Oldest event | 7 days on Snap's parameter page; 37 days in its introduction |
