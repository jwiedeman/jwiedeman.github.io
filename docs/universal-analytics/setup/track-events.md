---
title: Events
summary: A Universal Analytics event had a category, an action, an optional label and an optional whole-number value. By default it also stopped the visit counting as a bounce.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230118142630/https://developers.google.com/analytics/devguides/collection/analyticsjs/events
  - https://web.archive.org/web/20221219181021/https://developers.google.com/analytics/devguides/collection/gajs/eventTrackerGuide
  - https://web.archive.org/web/20230123112813/https://developers.google.com/analytics/devguides/collection/gtagjs/events
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://web.archive.org/web/20120510054954/https://developers.google.com/analytics/community/gajs_changelog
  - https://support.google.com/analytics/answer/1009409
  - https://support.google.com/analytics/answer/11091026
order: 2
---

| Field | Required | Example | Size limit |
|---|---|---|---|
| Category | Yes | `Videos` | 150 bytes |
| Action | Yes | `play` | 500 bytes |
| Label | No | `Fall campaign` | 500 bytes |
| Value | No | `42` | Whole number, not negative |

```javascript
// ga.js
_gaq.push(['_trackEvent', 'Videos', 'play', 'Fall campaign', 42]);

// analytics.js
ga('send', 'event', 'Videos', 'play', 'Fall campaign', 42);

// gtag.js with a UA- property
gtag('event', 'play', {
  event_category: 'Videos',
  event_label: 'Fall campaign',
  value: 42
});
```

In gtag.js the event's name was the **action**, not the category. Leave out the category and it became `general` or, for Google's suggested event names, `engagement` or `ecommerce`.

## Why teams struggled with it

Three text boxes had to hold everything. There was no standard for what went where, so one site put the page in the label and another put it in the category. Renaming anything split the history in two. Anything further needed a [custom dimension](doc:universal-analytics/setup/custom-dimensions).

When reading an old setup, find the tracking plan first. Without one, export the category and action pairs from the code or the tag manager, because the reports are gone.

## Non-interaction events

An ordinary event counted as activity. An event sent automatically on page load therefore removed every bounce on that page and pushed the bounce rate towards zero. This was one of the most common faults in Universal Analytics.

The fix was to mark the event:

```javascript
// ga.js, from October 2011
_gaq.push(['_trackEvent', 'Videos', 'autoplay', 'Intro', 0, true]);

// analytics.js
ga('send', 'event', 'Videos', 'autoplay', 'Intro', { nonInteraction: true });

// gtag.js
gtag('event', 'autoplay', { event_category: 'Videos', non_interaction: true });
```

If you compare a saved bounce rate with a later one, check whether events were added in between. See [bounce rate](doc:universal-analytics/reference/sessions-and-metrics#bounce-rate).

## Links that leave the page

The browser could stop the script before the hit was sent. Sites used one of two fixes:

- `transport: 'beacon'`, which lets the browser finish sending after the page has gone.
- Cancel the click, send the hit, and go to the new page in `hitCallback`. If the script was blocked, the callback never ran and the link did nothing. Code like this is still a risk when you [remove the tag](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

## Moving events to GA4

Do not copy category, action and label across. Choose an event name and give each detail its own parameter. See [GA4 mapping](doc:universal-analytics/reference/ga4-mapping#events) and [GA4 events](doc:google-analytics/setup/track-events).
