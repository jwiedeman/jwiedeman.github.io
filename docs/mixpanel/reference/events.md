---
title: Automatic events and properties
summary: The event names Mixpanel creates on its own, the properties the web SDK adds to every event, and the reserved names you should not reuse.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-methods/autocapture
  - https://docs.mixpanel.com/docs/data-structure/property-reference/default-properties
  - https://docs.mixpanel.com/docs/data-structure/property-reference/reserved-properties
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/pricing
order: 1
---

Mixpanel has no list of recommended business events like GA4's `purchase`. You name your own. The names below are the ones Mixpanel itself creates or treats specially.

## Events Mixpanel creates

| Raw name | Shown as | Sent when |
|---|---|---|
| `$mp_web_page_view` | [Auto] Page View | Page load with `track_pageview` or Autocapture |
| `$mp_click` | [Auto] Element Click | Autocapture |
| `$mp_dead_click` | [Auto] Dead Click | Click with no visible response in 500 ms (Autocapture) |
| `$mp_rage_click` | [Auto] Rage Click | 4 clicks within 1 second and 30 px (Autocapture) |
| `$mp_input_change` | [Auto] Input Change | Autocapture; the typed value is not sent |
| `$mp_submit` | [Auto] Form Submit | Autocapture; field contents are not sent |
| `$mp_scroll` | [Auto] Page Scroll | Autocapture, at 25, 50, 75 and 100% |
| `$mp_page_leave` | [Auto] Page Leave | Autocapture with `page_leave: true` |
| `$mp_page_view` | | Screen view from Android Autocapture; other mobile SDKs use their own names |
| `$identify`, `$merge`, `$create_alias` | | Identity calls (Original ID Merge); not billed |
| `$opt_in` | | `opt_in_tracking()`; not billed |
| `$mp_session_record` | | Session Replay checkpoint; not billed |
| `$experiment_started` | | A user is exposed to an experiment or flag |

## Properties the web SDK adds

| Property | Holds |
|---|---|
| `$device_id`, `$user_id` | Anonymous and identified IDs |
| `$insert_id` | Unique ID for [deduplication](doc:mixpanel/setup/server-side#stop-duplicates) |
| `mp_lib`, `$lib_version` | `web` and the SDK version |
| `$os`, `$browser`, `$browser_version`, `$device` | Parsed from the user agent |
| `$screen_height`, `$screen_width` | Screen size |
| `$current_url` | Page address |
| `$referrer`, `$referring_domain` | Referrer of this page |
| `$initial_referrer`, `$initial_referring_domain` | Referrer on the first visit, or `$direct` |
| `$search_engine`, `mp_keyword` | Search engine and keyword, when present in the referrer |
| `utm_*` and click IDs | See [campaign tags](doc:mixpanel/setup/track-events#campaign-tags-and-click-ids) |

## Properties added at ingestion

| Property | Holds |
|---|---|
| `$city`, `$region`, `mp_country_code` | Location from the IP address (the IP is not stored) |
| `$import` | `true` for events sent through `/import` |
| `mp_processing_time_ms` | When Mixpanel processed the event (UTC) |
| `$mp_api_endpoint` | Which host received it |
| `$mp_actor_type`, `$mp_actor_name` | `agent` or `bot` and its name, when the user agent identifies one |

## Reserved names

Do not use these for your own data:

- **Events:** `time`, `distinct_id`, `$insert_id`, `$device_id`, `$user_id`, `token` and `ip` have fixed meanings. `$ignore` makes the API drop the event silently.
- **Never** name a property `bucket` or `$bucket`; Mixpanel hides it and it stops other events appearing.
- **Profiles:** `$email`, `$phone`, `$name`, `$first_name`, `$last_name`, `$avatar` and `$created` are shown specially and passed to integrations.

Mixpanel's full lists are in its [default properties](https://docs.mixpanel.com/docs/data-structure/property-reference/default-properties) and [reserved properties](https://docs.mixpanel.com/docs/data-structure/property-reference/reserved-properties) pages, including the mobile SDKs.
