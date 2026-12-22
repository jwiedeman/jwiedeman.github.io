---
title: "Measurement Protocol"
group: "Collection methods"
order: 2
summary: "Sending events to an analytics tool over plain HTTP: how GA4's Measurement Protocol compares with other tools' APIs on identity, errors and duplicates."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4
    quotes:
      - "The Measurement Protocol is intended to supplement, not replace, automatic data collection methods"
      - "will remain operational with no plans for deprecation"
      - "we recommend building server-to-server event integrations using the Data Manager API"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/v1
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "An HTTP 204 No Content response confirms only that Google Analytics received the HTTP request."
      - "A server-generated session_id starts a"
      - "Google Analytics overrides timestamps older than 72 hours to 72 hours ago"
  - url: https://developer.mixpanel.com/reference/import-events
    quotes:
      - "Each event must contain an event name, time, distinct_id, and $insert_id. These are used to deduplicate events so that this endpoint can be safely retried."
      - "return a 400 status code if any of the events fail validation with details of the error"
      - "Mixpanel will ingest the events that pass validation"
  - url: https://amplitude.com/docs/apis/analytics/http-v2
    quotes:
      - "Amplitude ignores subsequent events sent with the same insert_id on the same device_id (if the event has a device_id value) in each app within the past 7 days."
      - "If the event doesn't have a user_id or device_id value, Amplitude can reject the event with a 400 status."
  - url: https://segment.com/docs/connections/sources/catalog/libraries/server/http-api/
    quotes:
      - "Segment returns a 200 response for all API requests except errors caused by large payloads and JSON errors"
      - "each payload has a userId and/or anonymousId"
      - "Segment deduplicates events using the messageId field"
  - url: https://plausible.io/docs/events-api
    quotes:
      - "The API still returns HTTP 202 with no obvious error, but the event is not recorded."
      - "x-plausible-dropped: 1"
      - "Not suitable: payment provider webhooks, scheduled jobs and retries."
      - "The raw value of User-Agent is used to calculate the user_id which identifies a unique visitor"
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - "If this value is not set Matomo will still track visits, but the unique visitors metric might be less accurate."
      - "If you set cdt to a datetime older than 24 hours then token_auth must be set."
      - "the positions of the invalid requests in requests, starting at 0"
      - "Only included when the bulk request is authenticated with the token_auth of a super user."
      - "none of its requests are stored then, and the whole bulk request can be sent again after a server error"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events
    quotes:
      - "Use app_instance_id instead of client_id for App events."
      - "The transaction_id parameter helps you avoid getting duplicate events for a purchase."
      - "Google Analytics doesn't automatically detect or remove duplicate in_app_purchase events."
---

"Measurement Protocol" is Google's name for sending Analytics events as plain HTTPS requests, without a tag. Other tools offer the same thing as a tracking, events or import API. Use one for what a browser cannot report: refunds, renewals, sales closed by phone. Google says its version is meant to supplement the tag, not replace it.[^1]

This page compares the APIs. To set up Google's, follow [Measurement Protocol in GA4](doc:google-analytics/setup/measurement-protocol).

## Which version you are looking at

Requests to the Universal Analytics version are pointless now: that product has not been available since 1 July 2024.[^2] If old server code still sends them, [remove or port it](doc:universal-analytics/setup/measurement-protocol). The GA4 version has no planned shutdown, but Google recommends its [Data Manager API](doc:google-analytics/setup/server-side) for new server-to-server work.[^1]

## A success code may mean nothing

The APIs differ most in what they tell you when an event is bad.

| API | Who the event belongs to | What a bad event returns | Safe to send twice? |
|---|---|---|---|
| GA4 Measurement Protocol | `client_id`, or `app_instance_id` for an app[^9] | `204` only says the request arrived[^3] | Purchases have a `transaction_id` to help avoid duplicates. Repeated `in_app_purchase` events are not removed[^9] |
| Mixpanel import | `distinct_id` | `400` with the reasons if you add `strict=1`; the good events in the batch are still stored[^4] | Yes, by `$insert_id` with the event name, time and user[^4] |
| Amplitude HTTP V2 | `user_id` or `device_id` | `400` is possible if neither is present[^5] | Yes, by `insert_id` on the same device, for 7 days[^5] |
| Segment HTTP API | `userId` or `anonymousId` | `200`, except for oversized or malformed JSON[^6] | Yes, by `messageId`[^6] |
| Plausible events API | Visitor's `User-Agent` and IP address | `202`, even when dropped as a bot. Look for the header `x-plausible-dropped: 1`[^7] | No event ID is documented |
| Matomo tracking API | `_id`, recommended | Bulk requests report how many were invalid, and which ones if you authenticate as a super user[^8] | After a server error, by default: a failed bulk request stores nothing[^8] |

So log the response body and headers, not only the status. Then compare a day of events in the tool with a day of records in your own database, because that is the only test that covers every row of the table.

## Carry the browser's identity to the server

An event sent with a made-up ID belongs to a made-up person. Save the tool's visitor ID with the order or lead while the customer is still in the browser, and send that value later. In GA4 the session needs the same care: a `session_id` invented on the server starts a separate session, which may lack a traffic source.[^3]

Tools without a stored ID cannot do this. Plausible recognizes visitors by headers, so it says payment webhooks and scheduled jobs are unsuitable: the event arrives with no visit to join.[^7] Send it from the request that shows the thank-you page.

## Late events

Check how far back an API accepts before you build a nightly job. By default, GA4 moves anything older than 72 hours to 72 hours ago, which puts it on the wrong day.[^3] Matomo accepts older dates but requires an authentication token beyond 24 hours.[^8]

## Retries

A timeout does not tell you whether the event was stored. Give each event a fixed ID taken from your own data, such as the order number plus the event name, and reuse it on every attempt. A random ID created inside the retry loop defeats the purpose. [Duplicate events](doc:concepts/tracking/duplicate-events) covers the same problem in the browser.
