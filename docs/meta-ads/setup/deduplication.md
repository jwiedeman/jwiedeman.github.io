---
title: Deduplicate pixel and server events
summary: Give the browser and server copies of each event the same name and the same event ID; Meta keeps one if both arrive within 48 hours of the first.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - "they must set up a deduplication method to ensure that the ad delivery system is able to differentiate between distinct and overlapping events"
      - "Advertisers who do not send the same event twice via both the Conversions API and Meta Pixel do not need to set up deduplication for those events."
      - "We determine if events are identical based on their **ID** and **name**."
      - "parameter for the Pixel is the fourth argument in the `fbq` track call"
      - "An image Pixel tag with the `eid` parameter"
      - "sent to the same Pixel ID within 48 hours, we discard the subsequent events"
      - "events are only deduplicated if they are received within 48 hours of when we receive the first event with a given `event_id`"
      - "If server and browser events do not differ meaningfully in their content, we generally prefer the event that is received first."
      - "you must use `event_name`, `fbp` and/or `external_id` consistently across browser and server events"
      - "it only works for deduplicating events sent first from the browser and then through the server"
      - "Server events will not be discarded if a browser event has not been received in the past 48 hours"
      - "If you send us two consecutive browser events with the same information, we do not discard either."
      - "If you send us two consecutive server events with the same information, we do not discard either."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
    quotes:
      - "(that is, within 5 minutes of each other), we favor the browser/app event"
      - "An order number or transaction ID are two potential identifiers that can be used for `event_id`."
      - "a random number (so long as the same random number is sent between browser and server events) can be used"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
    quotes:
      - "if we receive the same `event_id` and `event_name` more than once, we keep only the first copy"
      - "That makes batch retries safe."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "either `event_id` or a combination of `external_id` and `fbp` are included. Include all of these parameters"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "click on the **Event Details** button for an event type to get more specific information. On this page, navigate to the **Event Deduplication** tab."
      - "This is the percentage of events that have been deduplicated from each event source."
      - "Having low Overlap means that the implementation is either sending non-unique dedupe keys from one/either source or sending events with a dedupe key from only one source."
order: 5
---

When the pixel and the [Conversions API](doc:meta-ads/setup/server-side) both report the same order, Meta needs a way to tell that they are one order.[^1] Without it, purchases can be counted twice and bidding chases conversions that did not happen. Events sent by only one route need nothing.[^1]

## Use an event ID

Send the same pair from both sides:

| | Browser | Server |
|---|---|---|
| Name | `fbq('track', 'Purchase', ...)` | `"event_name": "Purchase"` |
| ID | `{eventID: 'ORDER-1234'}` as the fourth argument[^1] | `"event_id": "ORDER-1234"` |

```js
fbq('track', 'Purchase', {value: 12, currency: 'USD'}, {eventID: 'ORDER-1234'});
```

The image pixel takes it as `eid=ORDER-1234`.[^1] For an event with no parameters, pass an empty object: `fbq('track', 'Lead', {}, {eventID: 'LEAD-5678'})`. These follow Meta's documented syntax and were not run against a live dataset.

## How Meta decides

- Events match when the name and ID match and they were sent to the same dataset.[^1]
- The limit is [[fact:meta-ads#dedup_window]] from when Meta receives the first event with that ID.[^1] A copy that arrives later is not removed.
- Which copy stays depends on timing. Meta generally keeps the first,[^1] but if the two arrive within about five minutes of each other it favors the browser copy.[^2]
- Resending a server event with the same `event_id` and `event_name` keeps only the first copy, which makes retries safe.[^3]
- Meta describes no such rule for two browser events with the same ID. Do not rely on the ID to repair a pixel that fires twice; [find the second one](doc:meta-ads/troubleshoot/common-problems#events-counted-twice).

## Choose the ID

Use something both sides already know. For purchases, Meta suggests the order number. For other events, a random ID works if both sides send the same one:[^2] generate it in the browser, use it in the pixel call, and pass it to the server with the form or request. A fresh random ID on each side breaks deduplication completely.

## The fallback: fbp or external ID

If you cannot share an ID, Meta also compares `event_name` with `fbp` and/or `external_id` sent on both sides. It is weaker. In general it works only when the browser event arrives first: a server event is kept if no browser event was received in the past 48 hours, even if an identical one follows. It never merges two browser events or two server events.[^1] Send these fields anyway; Meta's advice is to include the event ID and both of them.[^4]

## Check it

In Events Manager, open the dataset's **Overview**, click **Event details** for an event type and open the **Event deduplication** tab. It shows the share of events deduplicated from each source and how often each key was present. A low overlap means that one side sends no ID, or IDs that are not unique.[^5]
