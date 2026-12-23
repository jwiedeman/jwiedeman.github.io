---
title: 'Limits'
summary: 'Event and batch sizes, rate limits, deduplication, retries, schema display caps and other numbers that decide whether Segment keeps or drops your data.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'There is a maximum of 32 KB per normal API request.'
      - 'Segment''s API responds with 400 Bad Request if these limits are exceeded.'
      - 'The batch API endpoint accepts a maximum of 500 KB per request, with a limit of 32 KB per event in the batch.'
      - 'Each batch request can only have up to 2500 events'
      - 'Segment returns a 200 response but rejects the event when the number of batched events exceeds the limit.'
      - 'Segment returns a 200 response for all API requests except errors caused by large payloads and JSON errors'
      - 'Requests that exceed acceptable limits may be rejected with HTTP Status Code 429.'
      - 'the response header contains Retry-After and X-RateLimit-Reset headers'
  - url: https://www.twilio.com/docs/segment/connections/rate-limits
    quotes:
      - 'Events ingested by Segment have a limit of 10,000 properties per individual event received.'
      - 'will drop any corresponding values'
      - 'If any sources send more than 1,000 events per second in a workspace without prior arrangement, Segment reserves the right to queue any additional events'
      - 'when more than 1,000 requests per second to a downstream destination fail or when the failure rate for a downstream destination exceeds 50% for more than 72 hours'
  - url: https://www.twilio.com/docs/segment/guides/duplicate-data
    quotes:
      - 'Segment guarantees that 99% of your data won''t have duplicates within an approximately 24 hour look-back window.'
      - 'Segment deduplicates on the event''s messageId, not on the contents of the event payload.'
      - 'The messageId field is limited to 100 characters.'
      - 'Duplicate events that are more than 24 hours apart from one another deduplicate in the Warehouse.'
  - url: https://www.twilio.com/docs/segment/connections/destinations
    quotes:
      - 'Segment''s internal systems retry failed destination API calls for four hours with a randomized exponential backoff after each attempt.'
      - 'Retries happen automatically for all customers, while replays are available on request for Business Tier customers.'
      - 'Segment recommends cloud-mode destinations because you can benefit from Segment''s system features, like retries, replays'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'Analytics.js retries up to 10 times, with increasing backoff intervals between attempts.'
      - 'A maximum of 100 events can be queued to avoid using too much local storage.'
  - url: https://www.twilio.com/docs/segment/connections/sources/schema/schema-unique-limits
    quotes:
      - 'only the first 4,000 events will be visible on the Schema page for a given Source'
      - 'The event details page for a specific event can only show the first 300 properties by default.'
      - 'The Identify page can only show the first 300 traits by default.'
      - 'all future events will still be tracked and sent to your Destinations'
      - 'In your Source, navigate to Settings, then Schema Configuration. Scroll down to the Clear Schema History setting.'
      - 'You can''t clear Identify/Group traits if your Source is connected to a Tracking Plan.'
  - url: https://www.twilio.com/docs/segment/connections/sources/debugger
    quotes:
      - 'The Debugger shows sampled events as they come in (up to 500 events).'
  - url: https://www.twilio.com/docs/segment/connections/destinations/destination-filters
    quotes:
      - 'Segment supports 10 filters per destination.'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/schema
    quotes:
      - 'Segment sets the string column length limit at 512 characters and truncates longer strings.'
  - url: https://www.twilio.com/docs/segment/connections/storage/warehouses/faq
    quotes:
      - 'Segment loads up to two months of your historical data when you connect a warehouse.'
      - 'For full historical backfills you''ll need to be a Segment Business plan customer.'
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Seats 10 10 Unlimited'
      - 'Sources 2 Sources Unlimited Unlimited'
  - url: https://www.twilio.com/docs/segment/privacy/user-deletion-and-suppression
    quotes:
      - 'both regulation types are limited to 110,000 users every calendar month'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/concepts
    quotes:
      - 'The user session for a Segment Team Member is 7 days.'
      - 'Team Members in a HIPAA eligible workspace have a 15 minute user session across all workspaces.'
order: 4
---

## Sending

| Limit | Value | Over it |
|---|---|---|
| One event[^1] | [[fact:segment#event_size]] | `400 Bad Request` |
| One batch request[^1] | [[fact:segment#batch_size]], at most 2,500 events | Over 500 KB: `400`. Over 2,500 events: `200`, but the events are rejected |
| Properties per event[^2] | 10,000 | The extra properties are dropped |
| `messageId`[^3] | 100 characters | |
| Rate per workspace[^1][^2] | [[fact:segment#rate_limit]] | Queued, or refused with `429` and a `Retry-After` header |

Apart from oversized requests, broken JSON and rate limiting, the API answers `200 OK` whether or not it accepts the event.[^1] A missing user ID gives you no error status. Check the [Debugger](doc:segment/troubleshoot/debugging), not the response code.

## Duplicates

Segment drops an event whose `messageId` it saw within [[fact:segment#dedup_window]]. It guarantees that 99% of your data will be free of duplicates in that window, not all of it. The check is on the ID only, never on content, so two events with different IDs both stay. Warehouses remove later repeats of the same ID.[^3]

## Delivery to destinations

| What | Value |
|---|---|
| Retries from Segment to a cloud destination[^4] | Four hours, with growing gaps |
| Retries from Analytics.js to Segment[^5] | Up to 10 attempts; at most 100 events queued in the browser |
| When Segment may cut retries[^2] | More than 1,000 failing requests a second to one destination, or a failure rate over 50% for more than 72 hours |
| Replays of older data[^4] | Business plan, by request to support, within the [retention period](doc:segment/admin/data-retention) |
| Filters per destination[^8] | 10 |

After four hours a failed event does not reach that destination unless you have it replayed. Retries are a feature of cloud-mode destinations; device-mode tools are called straight from the browser and do not get them from Segment.[^4]

## Warehouses

| What | Value |
|---|---|
| Text in one column[^9] | 512 characters; the rest is cut off |
| History loaded when you connect a warehouse[^10] | Up to two months; a full backfill needs the Business plan |

## Display caps

These hide data in the app but do not drop it.

| Where | Shows at most |
|---|---|
| Source **Schema**[^6] | 4,000 event names; 300 properties per event; 300 traits |
| **Debugger**[^7] | A sample of up to 500 recent events |

Once the schema is full, new events are still delivered but do not appear there, so you cannot [filter](doc:segment/use/filter-data) them there either. Clear old entries under the source's **Settings → Schema Configuration → Clear Schema History**. Traits cannot be cleared while a tracking plan is connected.[^6]

## Accounts

| Limit | Value |
|---|---|
| Seats[^11] | [[fact:segment#seats]] |
| Sources on Free[^11] | [[fact:segment#free_sources]] |
| Deletion requests[^12] | [[fact:segment#monthly_regulations]] |
| Login session[^13] | 7 days; 15 minutes for members of a HIPAA-eligible workspace |
