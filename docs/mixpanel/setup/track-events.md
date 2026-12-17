---
title: Track events
summary: Send events with mixpanel.track(), add super properties to every event, and decide whether to turn on Autocapture, which records page views, clicks, inputs, submits and scrolls.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/tracking-methods/autocapture
  - https://docs.mixpanel.com/docs/what-to-track
  - https://docs.mixpanel.com/docs/data-structure/events-and-properties
  - https://docs.mixpanel.com/docs/data-governance/lexicon
order: 3
---

## Send an event

```javascript
mixpanel.track("Plan Upgraded", {
  plan: "pro",
  billing: "annual",
  price: 120,
});
```

The first argument is the event name; the object holds event properties. Keep the list of event names short and put variations in properties: one `Sign Up` event with `method: "google"` is easier to report on than `Google Sign Up` and `Email Sign Up`. Names are case sensitive.

To measure how long something took, call `mixpanel.time_event("Upload Finished")` when it starts. The later `track("Upload Finished")` gets a duration property.

## Properties on every event

Super properties are stored in the Mixpanel cookie and added to every later event from that browser.

```javascript
mixpanel.register({ app_version: "4.2.0" });          // overwrite each time
mixpanel.register_once({ first_landing: location.pathname }); // keep the first value
```

User properties describe the person, not the event, and are set with `mixpanel.people.set()` after [`identify()`](doc:mixpanel/setup/user-id). Event properties keep the value at the time of the event; user properties hold only the latest value.

## Page views

`track_pageview: true` in `init` sends `$mp_web_page_view` on each page load. Single-page apps that change the address without a page load can use `track_pageview: "url-with-path"` (or `"full-url"`), or call `mixpanel.track_pageview()` on each route change.

## Campaign tags and click IDs

The web SDK adds these query parameters from the page address to events: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`, `utm_source_platform`, `utm_campaign_id`, `utm_creative_format`, `utm_marketing_tactic`, and the click IDs `gclid`, `wbraid`, `dclid`, `fbclid`, `msclkid`, `ttclid`, `twclid`, `li_fat_id`, `sccid` and `ko_click_id`. UTM names must be lowercase.

By default UTM values persist as super properties, so later events keep the first campaign. Mixpanel recommends `stop_utm_persistence: true` for its attribution reports. The first UTM values seen for an identified user are also saved on the profile as `initial_utm_*`.

## Autocapture

Autocapture is off unless your `init` call turns it on (`autocapture: true`, SDK 2.60.0 or later). It then records:

| Event | Raw name | On by default |
|---|---|---|
| [Auto] Page View | `$mp_web_page_view` | Yes |
| [Auto] Element Click | `$mp_click` | Yes |
| [Auto] Dead Click | `$mp_dead_click` | Yes |
| [Auto] Rage Click | `$mp_rage_click` | Yes |
| [Auto] Input Change | `$mp_input_change` | Yes |
| [Auto] Form Submit | `$mp_submit` | Yes |
| [Auto] Page Scroll | `$mp_scroll` | Yes |
| [Auto] Page Leave | `$mp_page_leave` | No |

It does not record what users type or the text of elements unless you set `capture_text_content: true`. Each part can be switched off in the `autocapture` object, and elements with the class `mp-no-track` are skipped.

Every one of these is a billed event. Mixpanel suggests trying Autocapture in a test project first and watching the event count. It also advises against Autocapture on sites that handle health information.

## Change or drop events in the browser

The `hooks` option in `init` runs code before sending. `before_send_events` (SDK 2.40.0+) can edit any payload or return `null` to drop it. Use it to strip a property that should never leave the browser.

## Hiding or dropping an event later

In Lexicon you can hide an event, which only removes it from menus, or drop it, which stops ingesting it from that moment. Neither changes events already stored, and hidden events are still billed.

The [event reference](doc:mixpanel/reference/events) lists the automatic events and properties.
