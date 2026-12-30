---
title: Events
summary: Every event GA4 collects by itself on the web, every recommended event with its parameters, and the names Google reserves.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9234069
    quotes:
      - "the first time a user visits a website or launches an Android instant app"
      - "when a user engages the app or website"
      - "when the app is in the foreground or webpage is in focus for at least one second"
      - "each time the page loads or the browser history state is changed by the active site"
      - "Web stream: language page_location page_referrer page_title screen_resolution"
      - "when an application package is removed (uninstalled) from an Android device"
      - "the first time a user launches an app after installing or re-installing it"
      - "when a user completes an in-app purchase"
      - "when a user opens a notification sent by FCM"
      - "The event is sent when you integrate Firebase Crashlytics."
  - url: https://support.google.com/analytics/answer/9216061
    quotes:
      - "Under Enhanced measurement, slide the switch On to enable all options. Click to edit individual options as needed."
      - "By default, all event types are enabled."
      - "This event is collected automatically. You cannot turn off collection."
      - "An advanced setting on this option controls whether the event is sent based on browser-history events."
      - "You can optionally configure this event to look for other URL query parameters."
      - "when a 90% vertical depth becomes visible"
      - "The event populates the Percent scrolled dimension."
      - "Links to domains configured for cross-domain measurement will not trigger outbound click events."
      - "By default, the event is triggered based on the presence of one of the following 5 query parameters in the URL: q s search query keyword"
      - "For YouTube embedded videos that have JS API support enabled"
      - "when the video progresses past 10%, 25%, 50%, and 75% duration time"
      - "when a user clicks a link leading to a file (with a common file extension) of the following types: document text executable presentation compressed file video audio"
      - "'form_start': the first time a user interacts with a form in a session"
      - "'form_submit': when the user submits a form"
      - "You can only use the parameters in your reports if you create custom dimensions for them."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "optional, additional events you can configure to measure more behaviors"
      - "search_term string Yes t-shirts"
      - "currency is required if you set value"
      - "value is typically required for meaningful reporting"
      - "This event measures when a lead has been generated (for example, through a form)."
      - "This event measures when a user is marked as disqualified to become a lead"
      - "This event measures when a user contacts or is contacted by a representative."
      - "Log this event when a qualified lead is successfully converted into a customer."
      - "This event measures when a user is marked as not becoming a converted lead"
      - "transaction_id string Yes"
      - "Is the conversion from a `new` or `returning` customer?"
      - "One of item_id or item_name is required."
      - "score number Yes"
      - "achievement_id string Yes"
      - "There are no parameters for this event."
  - url: https://support.google.com/analytics/answer/13316687
    quotes:
      - "The following list isn't exhaustive and may be updated periodically."
      - "The following event names are reserved and can't be used."
      - "The following prefix is reserved and can't be used: query_id"
      - "you can use any automatically collected event names from the list below when you create or modify events"
      - "in_app_purchase is a reserved event for Web streams only"
      - "cid currency customer_id customerid dclid gclid session_id sessionid sfmc_id sid srsltid uid user_id userid"
      - "Additionally, parameter names can't begin with: _ (underscore) firebase_ ga_ google_ gtag."
  - url: https://support.google.com/analytics/answer/11109416
    quotes:
      - "the user closes the tab, window, or app; the user navigates to another screen or page"
      - "When the user navigates to the next page, the user_engagement event summarizes any remaining engagement time"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "Send the page_view event when appropriate"
order: 1
---

How to send one is in [Track events](doc:google-analytics/setup/track-events).

## Automatic on every website

The tag sends these without any setup:[^1]

| Event | When |
|---|---|
| `first_visit` | First time this browser is seen |
| `session_start` | A new session begins |
| `user_engagement` | The page was in focus for at least a second. Sent as the visitor leaves the page or switches away[^5] |
| `page_view` | The page loads, or the address changes without a reload |

Every web event carries `page_location`, `page_referrer`, `page_title`, `language` and `screen_resolution`.[^1]

## Enhanced measurement

Also on by default. Under **Enhanced measurement** in the web stream you can switch off each of these. `page_view` belongs to the same group but always stays on; you can only stop it firing when the address changes without a reload.[^2]

| Event | When | Main parameters | Weakness |
|---|---|---|---|
| `scroll` | 90% of the page is reached, once per page | Fills the **Percent scrolled** dimension | One threshold only: no 25% or 50% |
| `click` | A link to another domain | `link_url`, `link_domain`, `outbound` | Internal clicks, and links to your [cross-domain list](doc:google-analytics/setup/cross-domain), are not included |
| `view_search_results` | The address contains `q`, `s`, `search`, `query` or `keyword` | `search_term` | You can add other parameters, but search that does not change the address is missed |
| `video_start`, `video_progress`, `video_complete` | Embedded YouTube: start; 10, 25, 50 and 75%; end | `video_title`, `video_percent` | Only with the YouTube JS API enabled |
| `file_download` | A link to a document, archive, audio, video or program file | `file_name`, `file_extension`, `link_url` | Counts the click, not the download |
| `form_start`, `form_submit` | First touch of a form in a session; submission | `form_id`, `form_name`, `form_destination` | Records the submission, not whether your server accepted it. Send your own event for leads |

Form parameters must be [registered](doc:google-analytics/setup/custom-dimensions) to appear in reports.[^2]

## Recommended: any site

| Event | Parameters |
|---|---|
| `login`, `sign_up` | `method` |
| `search` | **`search_term`** |
| `select_content` | `content_type`, `content_id` |
| `share` | `method`, `content_type`, `item_id` |
| `join_group` | `group_id` |
| `tutorial_begin`, `tutorial_complete` | none |

In this and the following tables, all from Google's reference, bold means Google marks it required.[^3] For `value` and `currency` that is conditional: reports need a `value` to be useful, and any `value` needs a `currency`.[^3]

## Recommended: leads

These follow a lead from form to customer:[^3]

| Event | When | Parameters |
|---|---|---|
| `generate_lead` | A new enquiry is captured, for example an accepted form submission | **`currency`**, **`value`**, `lead_source` |
| `qualify_lead` | It is marked as meeting your criteria | **`currency`**, **`value`** |
| `disqualify_lead` | It does not | **`currency`**, **`value`**, `disqualified_lead_reason` |
| `working_lead` | Sales is in contact | **`currency`**, **`value`**, `lead_status` |
| `close_convert_lead` | It becomes a customer | `currency`, `value` |
| `close_unconvert_lead` | It is lost | **`currency`**, **`value`**, `unconvert_lead_reason` |

### Follow a demo request through sales

An example of a successful enquiry might pass through these stages.[^3]

1. The server accepts a demo request. Send `generate_lead` once. A [form submission](#enhanced-measurement) can still fail, so check the server response.
2. Sales confirms that the request meets its criteria. Send `qualify_lead`.
3. A representative speaks with the prospect. Send `working_lead`.
4. The prospect becomes a customer. Send `close_convert_lead`.

If the request failed the initial screening, use `disqualify_lead`. If a qualified opportunity later fell through, use `close_unconvert_lead`.[^3] Four stage events in the successful example describe one enquiry. Adding all four together would overstate lead volume.

The later stages often happen in a CRM. See [server-side collection](doc:google-analytics/setup/server-side) for ways to send them.

## Recommended: ecommerce

All take `items`,[^3] which is optional only for `refund` and `select_promotion`. See [Ecommerce](doc:google-analytics/setup/ecommerce).

| Event | Parameters besides `items` |
|---|---|
| `view_item_list` | **`currency`**, `item_list_id`, `item_list_name` |
| `select_item` | `item_list_id`, `item_list_name` |
| `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `add_to_wishlist` | **`currency`**, **`value`** |
| `begin_checkout` | **`currency`**, **`value`**, `coupon` |
| `add_shipping_info` | **`currency`**, **`value`**, `coupon`, `shipping_tier` |
| `add_payment_info` | **`currency`**, **`value`**, `coupon`, `payment_type` |
| `purchase` | **`transaction_id`**, **`currency`**, **`value`**, `tax`, `shipping`, `coupon`, `customer_type` |
| `refund` | **`transaction_id`**, **`currency`**, **`value`**, `tax`, `shipping`, `coupon` |
| `view_promotion`, `select_promotion` | `promotion_id`, `promotion_name`, `creative_name`, `creative_slot` |

**Item fields:** `item_id`, `item_name` (one of the two is required), `price`, `quantity`, `discount`, `coupon`, `item_brand`, `item_category` to `item_category5`, `item_variant`, `item_list_id`, `item_list_name`, `index`, `affiliation`, `location_id`, and the promotion fields.[^3]

## Recommended: games

Parameters from the same reference:[^3]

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

The Firebase SDK also collects `first_open`, `screen_view`, `in_app_purchase`, `app_update`, `app_remove` (Android only), `app_exception` (only with Crashlytics), `os_update` and notification events.[^1] Google keeps the [full list](https://support.google.com/analytics/answer/9234069).

## Reserved names

On the web, these names belong to Google. Do not send your own custom events under them:[^4]

`ad_impression`, `app_remove`, `app_store_refund`, `app_store_subscription_cancel`, `app_store_subscription_renew`, `click`, `error`, `file_download`, `first_open`, `first_visit`, `form_start`, `form_submit`, `in_app_purchase`, `page_view`, `scroll`, `session_start`, `user_engagement`, `video_progress`, `video_start`, `view_complete`, `view_search_results`. Names that begin with `query_id` are reserved too.[^4]

Two exceptions. The create and modify rules in Admin accept the automatic names,[^4] and Google documents sending `page_view` from code,[^6] for example in [single-page apps](doc:google-analytics/setup/single-page-apps). Google says the list is not exhaustive.[^4] It also has a longer list for apps, where `in_app_purchase` is allowed.[^4]

These parameter names cannot be registered as dimensions: `cid`, `currency`, `customer_id`, `customerid`, `dclid`, `gclid`, `session_id`, `sessionid`, `sfmc_id`, `sid`, `srsltid`, `uid`, `user_id`, `userid`. Nor can names that begin with `_`, `firebase_`, `ga_`, `google_` or `gtag.`[^4]
