---
title: Track events
summary: Send your own events with posthog.capture(), decide what autocapture records, add properties to every event, and assign users to companies with group analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/product-analytics/capture-events
  - https://posthog.com/docs/product-analytics/autocapture
  - https://posthog.com/docs/libraries/js/1.x.x
  - https://posthog.com/docs/product-analytics/group-analytics
  - https://posthog.com/docs/data/events
  - https://posthog.com/docs/product-analytics/troubleshooting
  - https://posthog.com/docs/data/utm-segmentation
  - https://posthog.com/docs/data/actions
order: 3
---

## Send an event

```javascript
posthog.capture("plan upgraded", { plan: "pro", billing: "annual" });
```

PostHog suggests names in the form object then verb: `project created`, `invite sent`. Names are case sensitive. Do not start your own names with `$`, which PostHog reserves, or `$ai_`, which is billed as an AI event.

## What autocapture records

With the default settings the web SDK sends:

| Event | When |
|---|---|
| `$pageview` | Page load and, with current `defaults`, each client-side route change |
| `$pageleave` | Leaving a page, when page views are captured |
| `$autocapture` | Clicks on links, buttons, inputs, selects, textareas and labels; form changes and submits; `contenteditable` changes; clipboard copies |
| `$rageclick` | Three clicks within 30 px and one second each |
| `$dead_click` | A click with no visible effect, if dead-click capture is on |

Autocaptured clicks appear with names like *clicked button with text "Delete"*. To build reliable reports on them, save them as **actions** in PostHog, which can match by text, selector or URL and also apply retroactively.

To keep an element out, give it the class `ph-no-capture`. To stop text capture across the site, set `mask_all_text: true`. To turn autocapture off, set `autocapture: false`; page views are controlled separately by `capture_pageview`.

Autocaptured events are billed like any other. The SDK also drops events in the browser above an average of 10 a second (bursts to 100), to stop runaway loops.

## Properties on every event

```javascript
posthog.register({ app_version: "4.2.0" });       // stored, added to every event
posthog.register_once({ first_seen_page: location.pathname });
```

Person properties describe the user and are set with `identify()` or `posthog.setPersonProperties()`; see [identify users](doc:posthog/setup/user-id).

## Campaigns and click IDs

The SDK records UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) and click IDs such as `gclid`, `gbraid`, `wbraid`, `gad_source`, `fbclid`, `msclkid`, `ttclid`, `twclid`, `dclid`, `igshid` and `mc_cid` from the page address, with the first-touch values also kept as `$initial_` person properties.

## Companies (group analytics)

```javascript
posthog.group("company", "company_id_123", { name: "Acme" });
```

Later events from that browser carry the group. A project can have five group types. Group analytics is a paid add-on.

## Change or drop events before sending

`before_send` in `init` receives each event; return it (changed or not) to send, or `null` to drop it. `property_denylist` removes named properties from every event.

The full list of automatic events and properties is in the [event reference](doc:posthog/reference/events).
