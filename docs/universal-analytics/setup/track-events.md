---
title: Events
summary: A Universal Analytics event had a category, an action, an optional label and an optional whole-number value. By default it also stopped the visit counting as a bounce.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/1033068
    quotes:
      - "Label (optional, but recommended)"
      - "Value (optional)"
      - "The value component is an integer"
      - "Negative integers are not supported."
      - "any implementation of Event measurement that automatically executes on page load will result in a zero bounce rate for the page"
      - "By default, the event hit is considered an interaction hit"
      - "the historical data for the original category will not be re-processed"
  - url: https://support.google.com/analytics/answer/11091026
    quotes:
      - "'event_category': <category>"
      - "'event_label': <label>"
  - url: https://github.com/google/closure-compiler/blob/master/contrib/externs/google_analytics_api.js
    quotes:
      - "_trackEvent = function(category, action, opt_label, opt_value, opt_noninteraction)"
  - url: https://www.googletagmanager.com/gtag/js?id=UA-12345-1
    quotes:
      - "var b=\"general\""
      - "b=\"ecommerce\""
      - "b=\"engagement\""
  - url: https://www.cardinalpath.com/blog/google-analytics-new-global-site-tag-offers-unified-google-product-tracking
    quotes:
      - "Category: engagement (based on the 'login' event name; an event named 'refund' would have a default Category of 'ecommerce')"
  - url: https://analytics.googleblog.com/2011/10/non-interaction-events-wait-what.html
    quotes:
      - "October 26, 2011"
      - "we are really excited to announce a new feature to the Analytics event tracking landscape: non-interaction events"
  - url: https://www.bounteous.com/insights/2019/11/19/non-interaction-events-google-analytics/
    quotes:
      - "we should observe that ni will be set to 1"
      - "By default, all events that are tracked into Google Analytics will count as an interaction"
  - url: https://github.com/googleanalytics/autotrack/blob/master/docs/plugins/outbound-link-tracker.md
    quotes:
      - "most browsers stop executing JavaScript on the current page once a link that requests a new page is clicked"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "b==\"beacon\"&&x(e,l,ca)"
      - "O.navigator.sendBeacon(a,b)"
      - "S(\"hitCallback\")"
order: 2
---
An event had four fields:[^1]

| Field | Required | Example |
|---|---|---|
| Category | Yes | `Videos` |
| Action | Yes | `play` |
| Label | No | `Fall campaign` |
| Value | No. A whole number, not negative | `42` |

The text fields had [size limits](doc:universal-analytics/reference/limits#configuration). The same event in each generation of the code:[^2][^3]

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

In gtag.js the event's name was the **action**, not the category. Leave out the category and it became `general` or, for Google's suggested event names, `engagement` or `ecommerce`.[^4][^5]

## Why teams struggled with it

Three text boxes had to hold everything. There was no standard for what went where, so one site put the page in the label and another put it in the category. Renaming anything split the history in two, because old data was not processed again.[^1] Anything further needed a [custom dimension](doc:universal-analytics/setup/custom-dimensions).

When reading an old setup, find the tracking plan first. Without one, export the category and action pairs from the code or the tag manager, because the reports are gone.

## Non-interaction events

An ordinary event counted as activity. An event sent automatically on page load therefore removed every bounce on that page and pushed the bounce rate to zero.[^1]

The fix, from October 2011, was to mark the event:[^6]

```javascript
// ga.js
_gaq.push(['_trackEvent', 'Videos', 'autoplay', 'Intro', 0, true]);

// analytics.js
ga('send', 'event', 'Videos', 'autoplay', 'Intro', { nonInteraction: true });

// gtag.js
gtag('event', 'autoplay', { event_category: 'Videos', non_interaction: true });
```

The hit then carries `ni=1`.[^7] On 23 December 2026 we loaded Google's live scripts into a simulated page and read the requests they tried to send. For `analytics.js` we set a test address, because the current file sends only the first hit to Google by default. Marked events from `ga.js` and `analytics.js` had the flag, as `utmni=1` and `ni=1`. We did not run the gtag.js line.

If you compare a saved bounce rate with a later one, check whether events were added in between. See [bounce rate](doc:universal-analytics/reference/sessions-and-metrics#bounce-rate).

## Links that leave the page

The browser could stop the script before the hit was sent.[^8] Sites used one of two fixes:

- `transport: 'beacon'`, which hands the hit to the browser's `sendBeacon`, so that it can finish after the page has gone.[^9]
- Cancel the click, send the hit, and go to the new page in `hitCallback`.[^9] If the script was blocked, the callback never ran and the link did nothing. Code like this is still a risk when you [remove the tag](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

## Moving events to GA4

Do not copy category, action and label across. Choose an event name and give each detail its own parameter. See [GA4 mapping](doc:universal-analytics/reference/ga4-mapping#events) and [GA4 events](doc:google-analytics/setup/track-events).
