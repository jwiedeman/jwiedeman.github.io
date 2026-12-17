---
title: Stop double-counted conversions
summary: When the same purchase is sent by the Ad Tag and the Events API, give both the same ID (clientDedupeId in the tag, eventId in the API) so Amazon keeps one; IDs are remembered for 90 days.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/event-de-duplication
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/faq
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
  - https://github.com/amzn/ads-pao-amznjs-gtm-template
order: 6
---

By default Amazon counts a purchase sent from the browser and the same purchase sent from your server as two conversions. Sales and ROAS then double. The fix is one shared ID per action.

| Source | Field |
|---|---|
| Amazon Ad Tag | `clientDedupeId` attribute on `trackEvent` |
| Events API | `eventId` on the event |
| GTM template | **Client Deduplication ID** field; in Automatic (GA4) mode it is filled from `transaction_id` |

Use the order or confirmation number. The values must match exactly, be at most 256 characters, and be unique to one action.

## How Amazon decides

Amazon removes duplicates three ways:

1. **Same ID.** The first event to arrive with a given ID is kept. Any later event with that ID, from any source and of any event type, is rejected for [[fact:amazon-ads#dedupe_window]]. If two arrive at the same moment, the Events API wins over the tag, and the tag over a mobile measurement partner.
2. **Near-identical events.** Events from the same person for the same conversion, with the same attributes, within 200 milliseconds count once.
3. **Counting method.** A definition set to count the first event only keeps one per person per 24 hours.

## Mistakes that cost data

- **Reusing an ID across event types.** An ID used on a `PageView` blocks a purchase with the same ID. Do not put the order number on page views.
- **Sending no ID.** Amazon gives each event a random one, so nothing matches and both copies count.
- **Confusing it with `uuid`.** The tag adds a `uuid` of its own. It is internal and does not deduplicate.

If you already send an `event_id` to other ad platforms for the same purpose, the same value works here.

## Check it worked

Go to **Off Amazon attribution → Conversions** and look at the **Excluded events** column. Exclusions mean duplicates are being dropped. None, while both sources send the same events, means the IDs do not match.

You do not need IDs when the tag and the API send different events, such as page views from the browser and offline sales from the server.
