---
title: Events
summary: Every event GA4 collects by itself on the web, every recommended event with its parameters, and the names you may not use.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9234069
  - https://support.google.com/analytics/answer/9216061
  - https://developers.google.com/analytics/devguides/collection/ga4/reference/events
  - https://support.google.com/analytics/answer/13316687
  - https://support.google.com/analytics/answer/11109416
order: 1
---

How to send one is in [Track events](doc:google-analytics/setup/track-events).

## Automatic on every website

| Event | When |
|---|---|
| `first_visit` | First time this browser is seen |
| `session_start` | A new session begins |
| `user_engagement` | The page was in focus for at least a second, sent as the visitor leaves |
| `page_view` | The page loads, or the address changes without a reload |

Every event carries `page_location`, `page_referrer`, `page_title`, `language` and `screen_resolution`.

## Enhanced measurement

On by default. Switch each off in the web stream.

| Event | When | Main parameters | Weakness |
|---|---|---|---|
| `scroll` | 90% of the page is reached, once per page | `percent_scrolled` | Short pages fire at once; no 25% or 50% |
| `click` | A link to another domain | `link_url`, `link_domain`, `outbound` | Internal clicks are not included |
| `view_search_results` | The address contains `q`, `s`, `search`, `query` or `keyword` | `search_term` | Misses search that does not change the address |
| `video_start`, `video_progress`, `video_complete` | Embedded YouTube, at 10, 25, 50 and 75% | `video_title`, `video_percent` | Only with the YouTube JS API enabled |
| `file_download` | A link to a document, archive, audio, video or program file | `file_name`, `file_extension`, `link_url` | Counts the click, not the download |
| `form_start`, `form_submit` | First touch of a form in a session; submission | `form_id`, `form_name`, `form_destination` | Can count failed submissions. Send your own event for leads |

Form parameters, and others without a built-in dimension, must be [registered](doc:google-analytics/setup/custom-dimensions) to appear in reports.

## Recommended: any site

| Event | Parameters |
|---|---|
| `login`, `sign_up` | `method` |
| `search` | **`search_term`** |
| `select_content` | `content_type`, `content_id` |
| `share` | `method`, `content_type`, `item_id` |
| `join_group` | `group_id` |
| `tutorial_begin`, `tutorial_complete` | none |

Bold means required. `value` always needs `currency`.

## Recommended: leads

| Event | When | Parameters |
|---|---|---|
| `generate_lead` | A form is sent | **`currency`**, **`value`**, `lead_source` |
| `qualify_lead` | It meets your criteria | **`currency`**, **`value`** |
| `disqualify_lead` | It does not | **`currency`**, **`value`**, `disqualified_lead_reason` |
| `working_lead` | Sales is in contact | **`currency`**, **`value`**, `lead_status` |
| `close_convert_lead` | It becomes a customer | `currency`, `value` |
| `close_unconvert_lead` | It is lost | **`currency`**, **`value`**, `unconvert_lead_reason` |

Everything after the first usually comes from a CRM, through the [Measurement Protocol](doc:google-analytics/setup/measurement-protocol) or data import.

## Recommended: ecommerce

All take `items`. See [Ecommerce](doc:google-analytics/setup/ecommerce).

| Event | Parameters besides `items` |
|---|---|
| `view_item_list` | `currency`, `item_list_id`, `item_list_name` |
| `select_item` | `item_list_id`, `item_list_name` |
| `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `add_to_wishlist` | **`currency`**, **`value`** |
| `begin_checkout` | **`currency`**, **`value`**, `coupon` |
| `add_shipping_info` | **`currency`**, **`value`**, `coupon`, `shipping_tier` |
| `add_payment_info` | **`currency`**, **`value`**, `coupon`, `payment_type` |
| `purchase` | **`transaction_id`**, **`currency`**, **`value`**, `tax`, `shipping`, `coupon`, `customer_type` |
| `refund` | **`transaction_id`**, **`currency`**, **`value`**, `tax`, `shipping`, `coupon` |
| `view_promotion`, `select_promotion` | `promotion_id`, `promotion_name`, `creative_name`, `creative_slot` |

**Item fields:** `item_id`, `item_name` (one of the two is required), `price`, `quantity`, `discount`, `coupon`, `item_brand`, `item_category` to `item_category5`, `item_variant`, `item_list_id`, `item_list_name`, `index`, `affiliation`, `location_id`, and the promotion fields.

## Recommended: games

| Event | Parameters |
|---|---|
| `level_start` | `level_name` |
| `level_end` | `level_name`, `success` |
| `level_up` | `level`, `character` |
| `post_score` | **`score`**, `level`, `character` |
| `unlock_achievement` | **`achievement_id`** |
| `earn_virtual_currency` | `virtual_currency_name`, `value` |
| `spend_virtual_currency` | **`virtual_currency_name`**, **`value`**, `item_name` |

## Apps

The Firebase SDK also collects `first_open`, `screen_view`, `in_app_purchase`, `app_update`, `app_remove` (Android only), `app_exception`, `os_update` and notification events. Google keeps the [full list](https://support.google.com/analytics/answer/9234069).

## Reserved names

On the web, these names belong to Google. Do not send your own custom events under them:

`ad_impression`, `app_remove`, `app_store_refund`, `app_store_subscription_cancel`, `app_store_subscription_renew`, `click`, `error`, `file_download`, `first_open`, `first_visit`, `form_start`, `form_submit`, `in_app_purchase`, `page_view`, `scroll`, `session_start`, `user_engagement`, `video_progress`, `video_start`, `view_search_results`.

Two exceptions. The create and modify rules in Admin accept the automatic names, and Google documents sending `page_view` from code for [single-page apps](doc:google-analytics/setup/single-page-apps). Google says the list is not exhaustive.

These parameter names cannot be registered as dimensions: `cid`, `currency`, `customer_id`, `customerid`, `dclid`, `gclid`, `session_id`, `sessionid`, `sfmc_id`, `sid`, `srsltid`, `uid`, `user_id`, `userid`. Nor can names that begin with `_`, `firebase_`, `ga_`, `google_` or `gtag.`
