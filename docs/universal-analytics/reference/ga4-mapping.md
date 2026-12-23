---
title: Universal Analytics to GA4
summary: What each Universal Analytics concept, ecommerce action and setting became in GA4, and which ones have no equivalent.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9964640
    quotes:
      - "every \"hit\" is an event; there is no distinction between hit types"
      - "Universal Analytics property hit types translate to events in a Google Analytics 4 property"
      - "Hit-scoped Event scoped custom dimension"
      - "User-scoped User scoped custom dimension"
      - "Session-scoped No Google Analytics 4 property equivalent"
      - "Product-scoped E-commerce parameters"
      - "Google Analytics 4 properties have one predefined event parameter for content group"
      - "Additional Universal Analytics content group dimensions may be implemented and operate separately in GA4 as event-scoped custom dimensions."
      - "does not require a separate User-ID reporting view"
      - "IP masking is enabled by default on Google Analytics 4 properties"
      - "custom task (analytics.js only) - not available in Google Analytics 4"
      - "timing - not available in Google Analytics 4"
      - "Page views in Universal Analytics translate to the page_view event in Google Analytics 4 properties."
      - "a screen_view event is triggered each time a user views a screen"
      - "it's better to rethink your data collection in terms of the Google Analytics 4 model rather than port your existing event structure"
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "You can compare Total Users from UA to Total Users in Google Analytics by using Explorations"
      - "Bounce rate is the inverse of Engagement rate."
      - "UA counts only one conversion per session for each goal."
      - "Learn more about Referral exclusions in UA and how to Identify unwanted referrals in GA4."
      - "it's not possible to duplicate a smart or duration goal using Google Analytics key events"
  - url: https://support.google.com/analytics/answer/11091026
    quotes:
      - "if your UA property has not specified a 'send_to' command, your site will send events to both your UA and GA4 properties"
      - "Event action becomes an event name in the Google Analytics 4 property."
      - "Event category, label, and value become event parameters in the Google Analytics 4 property"
      - "Google Analytics 4 lets you modify events as they're processed"
      - "several types of core user interactions such as file downloads, outbound linking, and video tracking"
      - "you may want to avoid double counting the same user interactions"
  - url: https://support.google.com/analytics/answer/11091422
    quotes:
      - "event category (such as video), event action (such as progress)"
      - "you might use a video_progress event, with video_title and video_percent as the event parameters"
  - url: https://www.googletagmanager.com/gtag/js?id=UA-12345-1
    quotes:
      - "\"checkout_progress\""
      - "\"set_checkout_option\""
      - "\"select_content\""
      - "action:\"promo_click\""
      - "action:\"checkout_option\""
      - "action:\"impressions\""
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "This event signifies an item was selected from a list."
      - "This event signifies a promotion was selected from a list."
      - "This event signifies a user has submitted their shipping information in an"
      - "This event signifies a user has submitted their payment information in an"
      - "This event signifies when one or more items is refunded to a user."
      - "The fifth category hierarchy or additional taxonomy for the item."
      - "add_shipping_info"
  - url: https://github.com/googleanalytics/ecommerce-migration-helper/blob/main/measurement_protocol.js
    quotes:
      - "id: \"item_id\""
      - "nm: \"item_name\""
      - "br: \"item_brand\""
      - "va: \"item_variant\""
      - "cc: \"coupon\", ps: \"index\""
      - "ti: \"transaction_id\""
      - "pal: \"item_list_name\""
      - "ta: \"affiliation\", tr: \"value\""
  - url: https://github.com/jpillora/go-ogle-analytics/blob/master/type-client.go
    quotes:
      - "must be a positive integer between 1 and 200, inclusive."
      - "The product category parameter can be hierarchical. Use"
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "You can export all of your raw events from Google Analytics properties"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "GA4 Realtime report"
      - "You will not have access to any current or historical Universal Analytics data"
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "March 20, 2025 Annotations"
---
## Concepts

Most of these are from Google's two comparison articles, on the [data](https://support.google.com/analytics/answer/9964640)[^1] and on the [metrics](https://support.google.com/analytics/answer/11986666).[^2]

| Universal Analytics | GA4 | Same thing? |
|---|---|---|
| Hit, of several types | Event | Every type became an event |
| Tracking ID `UA-12345-1` | Measurement ID `G-XXXXXXX` | No. A new property is needed |
| View | None | See [what replaced views](doc:universal-analytics/setup/views-and-filters#in-ga4) |
| Session | Session | [Different rules](doc:universal-analytics/reference/sessions-and-metrics#session) |
| Users | Total users | Close. GA4's main figure is active users |
| Bounce rate | Opposite of engagement rate | No |
| Goal | [Key event](doc:google-analytics/setup/key-events) | Close, if counted once per session |
| Category, action, label | Event name and parameters | No |
| Custom dimension, hit scope | Event-scoped dimension | Yes |
| Custom dimension, user scope | User property | Yes |
| Custom dimension, product scope | Item parameter | Yes |
| Custom dimension, session scope | None | Send it on every event instead |
| Content grouping, 5 | One built-in `content_group` | Use custom dimensions for more |
| User-ID view | User-ID, with no separate view | Yes, and in every report |
| Referral exclusion list | List of unwanted referrals | Yes |
| IP masking | Always on | No setting needed |
| `customTask`, timing hits | None | Timing can be sent as an ordinary event |
| Annotations, Realtime, BigQuery export | The same[^10][^9] | GA4 had no annotations until March 2025.[^11] BigQuery is now in the free version, with a [different layout](doc:universal-analytics/admin/analytics-360#the-bigquery-export) |

## Hits

Every hit type became an event.[^1]

| Hit type | GA4 event |
|---|---|
| Page view | `page_view`, sent automatically |
| Screen view | `screen_view` |
| Event | A name you choose |
| Transaction and items | `purchase` with `items` |
| Social | `share`, or a name you choose |
| Exception, timing | A name you choose, such as `exception` |

## Events

If a gtag.js site sent events to both products, Google translated them: the action became the event name, and category, label and value became parameters called `event_category`, `event_label` and `value`.[^3] This is why some GA4 properties are full of events named `click`, `submit` or `Click - Header`.

It is better to rebuild.[^1] An example, after one of Google's:[^4]

| | Universal Analytics | GA4 |
|---|---|---|
| Name | Category `Video`, action `progress` | `video_progress` |
| Details | Label `Intro, 75%` | `video_title: 'Intro'`, `video_percent: 75` |

Then check what GA4's enhanced measurement already collects, such as outbound clicks, downloads and video, so that you do not send it twice.[^3]

## Ecommerce

The middle column is how gtag.js still translates its own events for a `UA-` ID, as we read the live script on 23 December 2026.[^5] The last column is from Google's list of GA4 events.[^6]

| Enhanced Ecommerce action | Old gtag.js event | GA4 event |
|---|---|---|
| Impression | `view_item_list` | `view_item_list` |
| `click` | `select_content` | `select_item` |
| `detail` | `view_item` | `view_item` |
| `add`, `remove` | `add_to_cart`, `remove_from_cart` | The same |
| `checkout`, step 1 | `begin_checkout` | `begin_checkout` |
| `checkout`, later steps | `checkout_progress` | `add_shipping_info`, `add_payment_info` |
| `checkout_option` | `set_checkout_option` | A parameter on those two |
| `purchase`, `refund` | The same | The same |
| Promotion view | `view_promotion` | `view_promotion` |
| `promo_click` | `select_content` | `select_promotion` |

The fields map like this. The names are in a tool Google published for the move.[^7] Splitting one category into levels is up to you: the old field held up to five, with `/` between them.[^8]

| Product field | GA4 item field |
|---|---|
| `id`, `name` | `item_id`, `item_name` |
| `brand`, `variant` | `item_brand`, `item_variant` |
| `category`, with `/` between levels | `item_category`, `item_category2` up to `item_category5` |
| `list`, `position` | `item_list_name`, `index` |
| `price`, `quantity`, `coupon` | The same |
| Order `id`, `revenue` | `transaction_id`, `value` |

The structure is in [GA4 ecommerce](doc:google-analytics/setup/ecommerce).

## What has no new home

- Smart Goals and duration goals.[^2]
- View filters. GA4 can modify events as they arrive,[^3] which replaces some filters that rewrote values. For the rest, fix the data before it is sent.
- History. The Universal Analytics reports are gone,[^10] and GA4 starts from the day you set it up. Keep old totals in a spreadsheet or database and chart them there.
