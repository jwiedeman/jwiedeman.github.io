---
title: "Automatic and default events"
summary: The $-prefixed events that PostHog's web SDK sends, what triggers each, which are off by default, and the default properties attached to them.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/data/events
    quotes:
      - "Events starting with $ are PostHog defaults. Events starting with $ai_ are AI Observability events, which are stored and billed differently."
      - "Calculating bounce rate for web analytics relies on the $pageleave event."
      - "Connecting two users with the $create_alias event."
      - "Identifying an anonymous user with the $identify event."
      - "Creating and updating groups using $groupidentify events"
      - "Calculating exposure and statistical significance for experimentation with the $feature/experiment-feature-flag-key property and $feature_flag_called event."
      - "Search Engine $search_engine google Referrer URL $referrer https://google.com Referring Domain $referring_domain"
      - "Mailchimp Campaign ID mc_cid testMcCid123 Instagram Share Id igshid testIgshid123 TikTok Click ID ttclid"
      - "UTM Source utm_source newsletter UTM Medium utm_medium email UTM Campaign utm_campaign"
      - "Google Click ID gclid TeSter-123 Google Ads Source gad_source"
      - "Current URL $current_url https://example.com/page Host $host example.com Path Name $pathname /page Screen Height $screen_height"
      - "Active Feature Flags $active_feature_flags"
      - "IP Address $ip"
  - url: https://posthog.com/docs/product-analytics/autocapture
    quotes:
      - "PostHog automatically captures navigation events as $pageview and $pageleave events."
      - "Form submissions and form changes"
      - "PostHog fires a $rageclick event once it sees three clicks that are each within 30 pixels and 1 second of the previous one."
      - "autocapture must be enabled for $rageclick to fire"
      - "You can collect dead clicks with the Web SDK by enabling them in your project settings."
      - "When enabled with capture_copied_text set to true, we capture the copied or cut text as a Clipboard autocapture event."
      - "Application Backgrounded App moves to background"
      - "$screen Screen view changes, with screen name as property"
      - "Screen navigation and application lifecycle autocapture are enabled by default"
      - "Android – navigation, lifecycle, and deep-link autocapture enabled by default"
      - "React Native – disabled by default"
      - "With the latest SDK defaults, PostHog automatically ignores the most common culprits: navigation controls"
      - 'Changes on content with contenteditable="true".'
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "'history_change': Capture the initial pageview and pageviews when the pathname changes"
      - "By default, captures an $opt_in event unless disabled."
      - '"$copy_autocapture"'
      - '"$web_vitals"'
      - "A boolean here overrides the project setting. When unset, the project setting applies."
      - "a one-off $$client_ingestion_warning is sent reporting how many events were dropped"
  - url: https://posthog.com/docs/error-tracking/installation/web
    quotes:
      - "You can enable exception autocapture for the JavaScript Web SDK in the Error tracking section of your project settings. When enabled, this automatically captures $exception events"
  - url: https://posthog.com/docs/product-analytics/cutting-costs
    quotes:
      - "If you pass person properties, it captures a $set event instead"
      - "This means the $set event and all later events from that user are identified events"
  - url: https://posthog.com/docs/data/sessions
    quotes:
      - "either there's no activity for 30 minutes or the session has reached the maximum session duration of 24 hours"
      - "PostHog adds a $window_id property to each event. This property identifies the tab or window that sent the event."
      - "add a $session_id property to each event"
  - url: https://posthog.com/docs/privacy/data-collection
    quotes:
      - "The GeoIP enrichment transformation still adds location properties such as $geoip_country_name and $geoip_city_name to events and persons"
      - "PostHog removes the $ip property before it stores the event"
  - url: https://posthog.com/docs/data/utm-segmentation
    quotes:
      - "$initial_referrer, $initial_referring_domain as person properties"
      - "Initial (first-touch) properties like $initial_utm_source are backfilled when the user is identified."
  - url: https://posthog.com/docs/product-analytics/identify
    quotes:
      - "Merging users with $merge_dangerously is irreversible and has no safeguards!"
  - url: https://posthog.com/docs/privacy/data-storage
    quotes:
      - "AND properties.$current_url LIKE '%token=%'"
      - "this query selects pageviews from one week with a token in the URL"
order: 1
---

PostHog's web SDK sends `$pageview`, `$pageleave`, `$autocapture` and `$rageclick` with no extra code.[^2] Everything else on this page has to be switched on or called.

Event and property names that start with `$` belong to PostHog. Names starting `$ai_` are AI observability events, stored and billed differently.[^1]

## Sent without any code

| Event | Sent when |
|---|---|
| `$pageview` | A page loads.[^2] With `defaults` of `2025-05-24` or later, also when the path changes[^3] |
| `$pageleave` | The visitor leaves a page.[^2] Bounce rate depends on it[^1] |
| `$autocapture` | A click on a control, a form change or submission, or a change to `contenteditable` text[^2] |
| `$rageclick` | Three clicks, each within 30 pixels and one second of the one before. Needs autocapture on. Recent `defaults` ignore pagination and plus or minus buttons[^2] |

## Sent only if you turn them on

| Event | Turned on by |
|---|---|
| `$dead_click` | Project settings, or `capture_dead_clicks: true`. A click that changes nothing on the page[^2] |
| `$exception` | Exception autocapture, in the project's error tracking settings[^4] |
| `$web_vitals` | Project settings or `init`[^3] |
| `$copy_autocapture` | `capture_copied_text: true`.[^3] It records the copied text itself, so check your pages for private data first[^2] |

## Sent by SDK calls

| Event | Call |
|---|---|
| `$identify` | `posthog.identify()`[^1] |
| `$set` | `identify()` with changed properties for a user who is already identified, or `setPersonProperties()`[^5] |
| `$create_alias` | `posthog.alias()`[^1] |
| `$groupidentify` | `posthog.group()`[^1] |
| `$feature_flag_called` | Checking a feature flag. Experiments count exposure from it[^1] |
| `$opt_in` | `posthog.opt_in_capturing()`, once per visitor[^3] |
| `$$client_ingestion_warning` | None. The SDK sends it once when it [drops events for rate limiting](doc:posthog/troubleshoot/common-problems#this-capture-call-is-ignored-due-to-client-rate-limiting)[^3] |

`$merge_dangerously` is never sent for you. It is an event you send yourself to join two people, and it cannot be undone.[^9]

Mobile SDKs add `$screen` and lifecycle events such as `Application Opened` and `Application Backgrounded`. These are on by default for iOS and Android. In React Native, autocapture is off by default.[^2]

## Default event properties (web)

| Property | Holds |
|---|---|
| `$current_url`, `$host`, `$pathname` | The page address. `$current_url` can include private values from the query string[^10] unless you [strip it](doc:posthog/setup/track-events#change-or-drop-events-before-sending) |
| `$referrer`, `$referring_domain`, `$search_engine` | Where the visitor came from |
| `$browser`, `$browser_version`, `$os`, `$os_version`, `$device_type` | Browser and device |
| `$screen_height`, `$screen_width`, `$viewport_height`, `$viewport_width` | Sizes in pixels |
| `$lib`, `$lib_version` | `web`, and the SDK version |
| `$active_feature_flags` | Flags active for the visitor |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | Campaign parameters. No `$` prefix |
| `gclid`, `gbraid`, `wbraid`, `gad_source`, `gclsrc`, `dclid`, `fbclid`, `msclkid`, `twclid`, `li_fat_id`, `ttclid`, `igshid`, `mc_cid` | Ad and email click IDs. No `$` prefix |

These are from PostHog's published list of defaults.[^1] Four more are worth knowing:

- `$session_id` changes after 30 minutes without activity or after 24 hours. `$window_id` identifies the tab.[^6]
- `$ip` is stored only if the project keeps IP addresses.[^7]
- `$geoip_country_name`, `$geoip_city_name` and similar are added by PostHog's servers, even when the IP is discarded.[^7]

First-touch values are saved on the person as `$initial_utm_source`, `$initial_referrer` and so on.[^8]
