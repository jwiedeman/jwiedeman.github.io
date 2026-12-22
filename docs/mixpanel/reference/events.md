---
title: Built-in events and properties
summary: The event names Mixpanel creates itself, the properties its web SDK and servers add, and the names you must not use for your own data.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-methods/autocapture
    quotes:
      - 'On web, Autocapture collects the following predefined events.'
      - 'Android screen views use $mp_page_view, not the JavaScript event $mp_web_page_view'
      - 'Disabled; enable with autocapture: { page_leave: true }'
      - 'No content populated by an end user will be collected.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'Page view tracking is turned off by default.'
      - 'opt_in_tracking() also tracks an $opt_in event'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'Certain events and API updates are non-qualifying and excluded from the Monthly Events calculation'
      - 'Session Recording Checkpoint ($mp_session_record)'
      - 'from Mixpanel feature flags that aren''t running an experiment'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/hot-shard-limits
    quotes:
      - 'event will be changed to $hotshard_events'
  - url: https://docs.mixpanel.com/docs/data-structure/property-reference/default-properties
    quotes:
      - 'automatically collect certain properties on every event or user profile'
      - 'Name of the event sender''s device, if they''re on mobile web.'
      - 'Defaults to "$direct" if the user is not referred.'
      - 'this property will be omitted if the user lands directly'
      - 'Referring URL including your own domain.'
      - 'This property is only collected when search keywords are included in a URL.'
      - 'UTC timestamp in milliseconds when the event was processed by Mixpanel servers.'
      - 'api-js.mixpanel.com - Javascript SDK'
      - 'indicate that events were sent through /import API'
      - 'parsed from the IP property or the Latitude and Longitude properties'
      - 'Only present when $mp_actor_type is agent or bot.'
      - 'events tracked before classification was available, don''t have this property'
      - 'The value is stored as a 2-letter country code in the raw data'
  - url: https://docs.mixpanel.com/docs/data-structure/property-reference/reserved-properties
    quotes:
      - 'Do not name any property bucket or $bucket.'
      - 'will cause other events to not appear in the interface'
      - 'the ingestion API silently drops it, preventing it from entering your dataset'
      - 'Note that this is not auto-populated.'
      - 'when an event''s $device_id is already mapped to a different $user_id'
      - 'These properties, when populated, will affect the way Mixpanel processes your data.'
      - 'only $first_name and $last_name is exported'
order: 1
---

This page lists the names Mixpanel creates or treats specially. Your own events are up to you; see [track events](doc:mixpanel/setup/track-events).

## Events Mixpanel creates

| Raw name | Sent when |
|---|---|
| `$mp_web_page_view` | A page loads, with `track_pageview`[^2] or Autocapture |
| `$mp_click`, `$mp_dead_click`, `$mp_rage_click` | Web Autocapture sees a click, a click with no response, or repeated fast clicks[^1] |
| `$mp_input_change`, `$mp_submit` | Web Autocapture sees a field change or a form submit. What the user typed is not sent[^1] |
| `$mp_scroll` | Web Autocapture sees scrolling[^1] |
| `$mp_page_leave` | A visitor leaves, with `page_leave: true`[^1] |
| `$mp_page_view` | Android Autocapture sees a screen view. Do not mix it up with `$mp_web_page_view`[^1] |
| `$identify`, `$merge`, `$create_alias` | Identity calls. Not billed[^3] |
| `$opt_in` | `opt_in_tracking()` runs.[^2] Not billed[^3] |
| `$mp_session_record` | Session Replay checkpoint. Not billed[^3] |
| `$experiment_started` | A user sees a feature flag or experiment. Not billed for flags without an experiment[^3] |
| `$hotshard_events` | One ID sent [too many events in a day](doc:mixpanel/reference/limits#hot-shards)[^4] |

## Properties the web SDK adds

The SDK adds these to every event it sends:[^5]

| Property | Holds |
|---|---|
| `$device_id`, `$user_id` | The anonymous and the identified ID |
| `$insert_id` | A unique ID for [removing duplicates](doc:mixpanel/setup/server-side#stop-duplicates) |
| `mp_lib`, `$lib_version` | `web`, and the SDK version |
| `$os`, `$browser`, `$browser_version` | System and browser |
| `$device` | Device name, on mobile web only |
| `$screen_height`, `$screen_width` | Screen size |
| `$current_url` | Page address |
| `$referrer`, `$referring_domain` | The previous page, which can be on your own site. Missing on direct visits |
| `$initial_referrer`, `$initial_referring_domain` | The referrer of the first visit, or `$direct` |
| `$search_engine`, `mp_keyword` | The search engine; the keyword only if the address contained it |
| `utm_*` | See [campaign tags](doc:mixpanel/setup/track-events#campaign-tags-and-click-ids) |

## Properties Mixpanel's servers add

These are added when the event arrives:[^5]

| Property | Holds |
|---|---|
| `$city`, `$region`, `mp_country_code` | Location from the IP address or from coordinates you send. The country is a two-letter code |
| `mp_processing_time_ms` | When Mixpanel processed the event, in UTC. Break a report down by it to find late or imported data |
| `$import` | `true` for events sent through `/import` |
| `$mp_api_endpoint` | The host that received the event. Web SDK events show `api-js.mixpanel.com` |
| `$mp_actor_type`, `$mp_actor_name` | `agent` or `bot`, and its name. Missing for ordinary visitors and for events from before Mixpanel began classifying traffic |

## Names with a fixed meaning

These change how Mixpanel handles your data:[^6]

- `bucket` and `$bucket`: never use them. The property is hidden and can make other events disappear from the interface.
- `$ignore`: an event that carries it is silently thrown away.
- `time`, `distinct_id`, `$insert_id`, `$device_id`, `$user_id`, `token` and `ip`: use them only for their own purpose.
- `$identity_failure_reason`: added by Mixpanel when a device already belongs to another user.

On profiles, `$email`, `$phone`, `$name`, `$first_name`, `$last_name`, `$avatar` and `$created` are special. Two details matter: `$created` is not filled in for you, and cohort syncs export `$first_name` and `$last_name` but not `$name`.[^6]

Mixpanel's full lists, with the mobile SDKs, are its [default properties](https://docs.mixpanel.com/docs/data-structure/property-reference/default-properties) and [reserved properties](https://docs.mixpanel.com/docs/data-structure/property-reference/reserved-properties) pages.
