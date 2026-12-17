---
title: Track events
summary: Send events with add_event using a fixed key plus optional count, sum, duration and segmentation; keep values out of the key, because each app counts only a limited number of event keys.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
  - https://countly.com/learn/track-custom-events
  - https://support.countly.com/hc/en-us/articles/360037092072-Server-API-Reference
order: 2
---

```js
Countly.q.push(['add_event', {
  key: 'Purchase Completed',
  count: 1,
  sum: 49.90,
  dur: 25,
  segmentation: { plan: 'pro', payment: 'card' }
}]);
```

| Field | Meaning |
|---|---|
| `key` | The event's name. Required |
| `count` | How many times it happened. Defaults to 1 |
| `sum` | A number to add up, such as revenue |
| `dur` | Duration in seconds |
| `segmentation` | Properties as key/value pairs; these are what you can break the event down by |

Every SDK sends the same shape, so an event from the website and one from the app with the same key are one event.

## Keys

The key is the event's identity: a different spelling, capital letter or trailing space makes a different event, and renaming later splits its history. Never put a value in the key. Countly says each project counts only a limited number of event keys, 500 by default.

The SDK truncates keys over 128 characters and values over 256, and drops segmentation pairs beyond 100 per event. These limits can be raised in `init`.

## Timed events

```js
Countly.q.push(['start_event', 'Video Watched']);
// ...later
Countly.q.push(['end_event', { key: 'Video Watched', segmentation: { title: 'Intro' } }]);
```

The timer lives in memory, so a page reload loses it.

## Built-in helpers

| Call | Records |
|---|---|
| `track_clicks()` and `track_scrolls()` | Heatmap data |
| `track_links()` | Link clicks |
| `track_forms()` | Form submissions, with field values unless `track_form_values: false` |
| `track_errors()` | JavaScript errors as crashes |

Form tracking stores what people type. Turn off values, or do not use it on forms with personal data.

## Campaigns

The SDK reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content` from the landing address and stores them as **user properties**, not on each event. Add your own tags with the `utm` option.

## Missing events

Most are a key that differs from the plan, consent that was never given, or a filtering rule in the dashboard that accepts the request but drops the event. Check **Incoming Data** before any chart.

Samples follow Countly's documentation; we have not run them.
