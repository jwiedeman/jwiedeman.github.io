---
title: Track events and goals
summary: Call sa_event("event_name") or add data-simple-event to an element. Names keep only letters, digits and underscores. A goal's steps are counted separately, so it is not a per-visitor funnel.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/events
    quotes:
      - "Events that can happen within seconds from page load should be queued when the embed script hasn’t loaded yet."
      - "window.sa_event=window.sa_event||function(){var a=[].slice.call(arguments)"
      - "Our script replaces every other character (or group of characters) with an underscore and removes leading and trailing underscores."
      - "Event names are case-sensitive."
      - "Keep event names shorter than 1,000 characters. Longer names don’t show up in your dashboard."
      - "Do not track does not play nice with callbacks, please skip callbacks for Do Not Track visitors."
      - "if (window.sa_loaded && !dntActive) sa_event(\"outbound_link_to_affiliate\", callback);"
  - url: https://docs.simpleanalytics.com/events/inline
    quotes:
      - "From script version 12, our main script sends an event when a visitor interacts with an element that has a data-simple-event attribute."
      - "Put data-simple-event=\"form_name\" on your form tag."
      - "We never collect what visitors type into your form."
      - "Attributes starting with data-simple-event- are added as metadata, with dashes converted to underscores"
      - "Add data-detect-404=\"true\" to the script to send a page_404 event when a page contains “404” and a request to the same URL confirms the 404 status."
  - url: https://docs.simpleanalytics.com/automated-events
    quotes:
      - "This script is additional to the normal embed script."
      - "it will track outbound links, email addresses clicks, phone number clicks, and amount of downloads for common files (pdf, csv, docx, xlsx, zip, doc, xls)"
      - "The event is named after the number (for example phone_31612345678), or after the link’s title if it has one, and includes the number as phone metadata."
      - "To keep the old behavior, leave phones out of data-collect."
  - url: https://docs.simpleanalytics.com/metadata
    quotes:
      - "sa_event(\"click_buy\", { product_id: 10828, usd: 50.99 });"
      - "If values have the same keys, they will be overwritten by the latest collect method."
      - "Text is limited to 1000 characters. If it exceeds that limit, we truncate it."
      - "We don’t allow nesting, functions, plain objects, arrays, empty strings, null, and undefined."
      - "Do not include personal data in your metadata"
  - url: https://docs.simpleanalytics.com/goals
    quotes:
      - "You need a plan that includes goals."
      - "you can set up filters for your data and view the results in these cool goal cards"
  - url: https://docs.simpleanalytics.com/install.md
    quotes:
      - "Each step of a [goal](https://docs.simpleanalytics.com/goals) counts the matching data on its own."
      - "Visitors don't have to go through the earlier steps, so a later step can be higher than an earlier one."
  - url: https://www.simpleanalytics.com/pricing.md
    quotes:
      - "Not included: events, goals and the APIs"
order: 2
---

Events and goals are not part of the free plan.[^7] The samples below follow the vendor's documentation; we did not run them.

## Without code

Load the automated events script next to the normal one. It records outbound links, clicks on email and phone links, and downloads of common file types.[^3]

```html
<script async src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<script async src="https://scripts.simpleanalyticscdn.com/auto-events.js"></script>
```

A phone click is named after the number, such as `phone_31612345678`, or after the link's title. The number is stored as metadata either way. If your pages list private numbers, limit the script with `data-collect="outbound,emails,downloads"`.[^3]

## In the HTML

Since script version 12 the main script reads attributes. Put `data-simple-event` on a link, button or form; further `data-simple-event-` attributes become metadata. What people type into a form is not collected.[^2]

```html
<button data-simple-event="select_plan" data-simple-event-plan="team">Choose Team</button>
```

Adding `data-detect-404="true"` to the script tag sends a `page_404` event, but only if the text "404" is on the page and a second request to the same address returns status 404.[^2] An error page that says "Not found" without the number is missed.

## In JavaScript

```js
sa_event("click_buy", { product_id: 10828, usd: 50.99 });
```

If an event can happen within seconds of the page loading, put this queue in the `<head>` before your other scripts, or early calls are lost:[^1]

```html
<script>window.sa_event=window.sa_event||function(){var a=[].slice.call(arguments);window.sa_event.q?window.sa_event.q.push(a):window.sa_event.q=[a]};</script>
```

`sa_event` also accepts a callback, which many people use to send the visitor on to the next page. For a visitor with Do Not Track the callback cannot be relied on, and a link that waits for it may go nowhere. Check first:[^1]

```js
function go() { window.location.href = "https://example.com/"; }
var dnt = parseInt(navigator.msDoNotTrack || window.doNotTrack || navigator.doNotTrack, 10) === 1;
if (window.sa_loaded && !dnt) sa_event("outbound_link", go);
else go();
```

## Names and metadata

The script turns anything other than letters, digits and underscores into an underscore and trims the ends, so `Sign up!` arrives as `Sign_up`. Names are case-sensitive, and names of 1,000 characters or more do not show in the dashboard.[^1]

Metadata values can be text, numbers, booleans or dates. Arrays and nested objects are not allowed, and text is cut at 1,000 characters. If the same key is set in more than one place, the last one wins: event call, then the `sa_metadata` object, then the callback function. Personal data is forbidden.[^4]

## Goals are not funnels

A goal is a card built from filters on page views and events, with extra steps if you want them.[^5] Each step counts its matches separately. Nobody has to pass the first step to be counted in the second, so a later step can be larger than an earlier one.[^6] Read the ratio between steps as a comparison of totals, not as the share of people who continued.

## Sales

The docs describe no order type or duplicate check. Their example sends the amount as metadata, `usd: 50.99`.[^4] A thank-you page that is reloaded can send the event again, so record the order on your server if the total matters, and treat the figure here as an indication.
