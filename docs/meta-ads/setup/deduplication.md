---
title: Deduplicate pixel and server events
summary: Give the browser and server copies of each event the same name and the same event ID; Meta keeps one if both arrive within 48 hours of the first.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
order: 5
---

When the pixel and the [Conversions API](doc:meta-ads/setup/server-side) both report the same order, Meta needs a way to tell that they are one order. Without it, purchases are counted twice and bidding chases conversions that did not happen. Events sent by only one route need nothing.

## Use an event ID

Send the same pair from both sides:

| | Browser | Server |
|---|---|---|
| Name | `fbq('track', 'Purchase', ...)` | `"event_name": "Purchase"` |
| ID | `{eventID: 'ORDER-1234'}` as the fourth argument | `"event_id": "ORDER-1234"` |

```js
fbq('track', 'Purchase', {value: 12, currency: 'USD'}, {eventID: 'ORDER-1234'});
```

The image pixel takes it as `eid=ORDER-1234`. For an event with no parameters, pass an empty object: `fbq('track', 'Lead', {}, {eventID: 'LEAD-5678'})`. These follow Meta's documented syntax and were not run against a live dataset.

## How Meta decides

- Events match when the name and ID match and they were sent to the same dataset.
- Meta deduplicates only within [[fact:meta-ads#dedup_window]] of receiving the first event with that ID. A copy that arrives later counts again.
- If the two arrive within about five minutes of each other, Meta prefers the browser copy. Otherwise it generally keeps the first.
- Two browser events with the same ID are not merged with each other, and neither are two server events. Deduplication is only between sources. The exception is the Conversions API itself: resending a server event with the same `event_id` and `event_name` keeps only the first copy, which makes retries safe.

## Choose the ID

Use something both sides already know. For purchases, the order number. For other events, generate a random ID in the browser, use it in the pixel call, and pass it to the server with the form or request so the server sends the same value. Using a fresh random ID on each side breaks deduplication completely.

## The fallback: fbp or external ID

If you cannot share an ID, Meta also compares `event_name` with `fbp` and/or `external_id` sent on both sides. It is weaker. It works only when the browser event arrives first, and server events are not discarded if no browser match was seen in the past 48 hours. Send these fields anyway; Meta's best practice is to send the event ID and both of them.

## Check it

In Events Manager, open the dataset, click an event's details and choose **Event deduplication**. It shows the share of events deduplicated and how often each key was present on each side. A low overlap means one side is missing the ID or the two sides send different values.
