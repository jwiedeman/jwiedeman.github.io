---
title: Universal Analytics to GA4
summary: What each Universal Analytics concept, ecommerce action and setting became in GA4, and which ones have no equivalent.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9964640
  - https://support.google.com/analytics/answer/11986666
  - https://support.google.com/analytics/answer/11091026
  - https://support.google.com/analytics/answer/11091422
  - https://support.google.com/analytics/answer/11583528
  - https://support.google.com/analytics/answer/10270783
  - https://web.archive.org/web/20230117123640/https://developers.google.com/analytics/devguides/migration/ua/analyticsjs-to-gtagjs
  - https://developers.google.com/analytics/devguides/collection/ga4/reference/events
---

## Concepts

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
| User-ID view | User-ID in all reports | Better |
| Referral exclusion list | List of unwanted referrals | Yes |
| IP masking | Always on | No setting needed |
| `customTask`, timing hits | None | Timing can be sent as an ordinary event |
| Annotations, Realtime, BigQuery export | The same | BigQuery is now in the free version, with a [different layout](doc:universal-analytics/admin/analytics-360#the-bigquery-export) |

## Hits

| Hit type | GA4 event |
|---|---|
| Page view | `page_view`, sent automatically |
| Screen view | `screen_view` |
| Event | A name you choose |
| Transaction and items | `purchase` with `items` |
| Social | `share`, or a name you choose |
| Exception | A name you choose, such as `exception` |

## Events

If a gtag.js site sent events to both products, Google translated them: the action became the event name, and category, label and value became parameters called `event_category`, `event_label` and `value`. This is why some GA4 properties are full of events named `click`, `submit` or `Click - Header`.

It is better to rebuild. An example:

| | Universal Analytics | GA4 |
|---|---|---|
| Name | Category `Video`, action `progress` | `video_progress` |
| Details | Label `Intro, 75%` | `video_title: 'Intro'`, `video_percent: 75` |

Then check what GA4's enhanced measurement already collects, such as scrolls, outbound clicks and downloads, so that you do not send it twice.

## Ecommerce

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

- Smart Goals and duration goals.
- Filters that rewrite values. Fix the data before it is sent.
- History. Nothing from a Universal Analytics property can be loaded into GA4's reports. Keep old totals in a spreadsheet or database and chart them there.
