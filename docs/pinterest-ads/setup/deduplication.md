---
title: Deduplicate tag and server events
summary: Send the same event_id and event name from the Pinterest Tag and the Conversions API; Pinterest keeps the first copy and removes duplicates within 48 hours.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'Pass the event_id and event_name parameter in all the sources you use'
      - 'Pinterest retains the first event captured and removes duplicates within 48 hours.'
      - 'make it clear that there were only two unique purchase events, not four'
      - 'use any random number as long as it is the same sent for both browser and server events'
  - url: https://help.pinterest.com/en/business/article/add-event-codes
    quotes:
      - 'This id can be sent under any of the following field names, all case-sensitive: eventID event_id eid'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'Note that events that took place offline cannot be deduplicated.'
      - 'We recommend sending order_id to help us deduplicate events when necessary.'
  - url: https://help.pinterest.com/en/business/article/validating-your-set-up-with-event-testing
    quotes:
      - 'Select Events Overview from the left hand navigation'
      - 'Select Deduplication from the top navigation bar.'
      - 'This page shows event_id coverage metrics for each event type and also indicates if it’s below the resilient threshold.'
      - 'Our deduplication page within Events Overview only shows deduplication metrics within Pinterest Tag and Conversions API events.'
  - url: https://help.pinterest.com/en/business/article/eqs
    quotes:
      - 'Has overlap score >90% for all events'
order: 4
---

If the [tag](doc:pinterest-ads/setup/track-events) and the [Conversions API](doc:pinterest-ads/setup/server-side) both report the same checkout, Pinterest needs the same event name and the same ID to count it once.[^1]

| | Tag | Conversions API |
|---|---|---|
| Event | `pintrk('track', 'checkout', ...)` | `"event_name": "checkout"` |
| ID | `event_id: 'ORDER-1001'` in the event data | `"event_id": "ORDER-1001"` |

Pinterest keeps the first copy it receives and removes duplicates that arrive within [[fact:pinterest-ads#dedup_window]].[^1] A server job that sends yesterday's orders is inside that window. One that waits three days is not, so expect those orders to be counted twice.

The two sides spell some standard events differently, such as `AddToCart` on the tag and `add_to_cart` in the API. Use each side's own name from the [events table](doc:pinterest-ads/reference/events#standard-events).

On the tag, the field may be called `event_id`, `eventID` or `eid`. Case matters, so do not write `eventId`.[^2]

## Choose the ID

Use the order number for purchases. Two orders need two IDs, each sent from both sides, so that Pinterest sees two checkouts and not four.[^1] Send the order number as `order_id` too: Pinterest says it helps to remove duplicates when necessary.[^3] For events with no natural ID, generate a random one in the browser, send it with the tag, and pass it to your server for the API call.[^1]

Events that took place offline cannot be deduplicated.[^3] Do not send an order as `offline` if the tag has already reported it online.

## Check it

In Ads Manager, open **Conversions → Events overview**, click an event and choose **Deduplication**. It shows the share of events that carry an `event_id`, flags event types below Pinterest's threshold, and shows the rate of duplicates removed. It covers tag and Conversions API events only.[^4]

Overlap between the two also counts toward your [Event Quality](doc:pinterest-ads/setup/server-side#event-quality) score, where Good means more than 90 percent on all events.[^5]
