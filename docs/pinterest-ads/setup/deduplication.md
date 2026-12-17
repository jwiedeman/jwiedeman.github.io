---
title: Deduplicate tag and server events
summary: Send the same event_id and event name from the Pinterest Tag and the Conversions API; Pinterest keeps the first copy and removes duplicates within 48 hours.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://help.pinterest.com/en/business/article/validating-your-set-up-with-event-testing
  - https://help.pinterest.com/en/business/article/eqs
order: 4
---

If the [tag](doc:pinterest-ads/setup/track-events) and the [Conversions API](doc:pinterest-ads/setup/server-side) both report the same checkout, Pinterest needs one shared ID to count it once.

| | Tag | Conversions API |
|---|---|---|
| Event | `pintrk('track', 'checkout', ...)` | `"event_name": "checkout"` |
| ID | `event_id: 'ORDER-1001'` in the event data | `"event_id": "ORDER-1001"` |

Pinterest keeps the first copy it receives and removes duplicates that arrive within [[fact:pinterest-ads#dedup_window]].

## Choose the ID

Use the order number for purchases. Two orders need two IDs on each side, so that Pinterest sees two checkouts, not four or one. For events with no natural ID, generate a random one in the browser, send it with the tag, and pass it to your server for the API call.

## Check it

In Ads Manager, open **Conversions → Events overview**, click an event and choose **Deduplication**. It shows the share of events that carry an `event_id`, flags event types below Pinterest's threshold, and the rate of duplicates removed. The overlap between tag and server events also counts toward your Event Quality grade; Good needs more than 90 percent.
