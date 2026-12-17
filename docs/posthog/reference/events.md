---
title: Automatic events and properties
summary: The $-prefixed events PostHog's web SDK and ingestion create, and the default properties attached to each event.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/data/events
  - https://posthog.com/docs/product-analytics/autocapture
  - https://posthog.com/docs/product-analytics/identify
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/api/capture-v1
  - https://posthog.com/docs/data/utm-segmentation
  - https://posthog.com/docs/cdp/transformations/template-geoip
  - https://posthog.com/docs/libraries/js/1.x.x
order: 1
---

Event and property names that start with `$` belong to PostHog. Names starting `$ai_` are AI observability events, stored and billed differently. Everything else is yours.

## Events from the web SDK

| Event | Sent when |
|---|---|
| `$pageview` | Page load, and route changes with current `defaults` |
| `$pageleave` | The visitor leaves a page; used for bounce rate |
| `$autocapture` | Clicks, form changes and submits, clipboard copies |
| `$rageclick` | Three fast clicks in one spot |
| `$dead_click` | A click with no visible effect (when enabled) |
| `$exception` | An uncaught error (with error tracking on) |
| `$web_vitals` | Web Vitals (when enabled) |
| `$identify` | `posthog.identify()` |
| `$create_alias` | `posthog.alias()` |
| `$set` | Person properties change |
| `$groupidentify` | Group properties change |
| `$feature_flag_called` | A feature flag is evaluated; used for experiment exposure |
| `$opt_in` | `posthog.opt_in_capturing()` |

Mobile SDKs add `$screen` and app lifecycle events such as `Application Opened`.

## Special events you send

| Event | Effect |
|---|---|
| `$merge_dangerously` | Merges two people irreversibly |
| any event with `$process_person_profile: false` | Stored without a person profile (anonymous) |

## Default event properties (web)

| Property | Example |
|---|---|
| `$current_url`, `$host`, `$pathname` | Page address parts |
| `$referrer`, `$referring_domain`, `$search_engine` | Where the visitor came from |
| `$browser`, `$browser_version`, `$os`, `$os_version`, `$device_type` | Parsed from the user agent |
| `$screen_height`, `$screen_width`, `$viewport_height`, `$viewport_width` | Sizes in pixels |
| `$lib`, `$lib_version` | `web` and SDK version |
| `$session_id`, `$window_id` | Session and tab |
| `$active_feature_flags` | Flags active for the user |
| `$ip` | Request IP, unless discarded in project settings |
| UTM and click-ID properties | `utm_*`, `gclid`, `gbraid`, `wbraid`, `gad_source`, `gclsrc`, `dclid`, `fbclid`, `msclkid`, `twclid`, `li_fat_id`, `ttclid`, `igshid`, `mc_cid` |
| Location (`$geoip_country_code`, `$geoip_city_name` and others) | Added at ingestion by the GeoIP transformation |

First-touch campaign and referrer values are also saved on the person as `$initial_utm_source`, `$initial_referrer` and similar.

PostHog's full list is in its [events documentation](https://posthog.com/docs/data/events).
