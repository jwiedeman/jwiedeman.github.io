---
title: Server-side options
summary: Three different things are called server-side GA4. A tagging server relays browser events; the Measurement Protocol and Data Manager API send events from your own systems.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/intro
    quotes:
      - "The server runs in your own Google Cloud Platform project"
      - "in a different environment of your choosing"
      - "only you have access to the data in the server until you choose to send it elsewhere"
      - "You have full control over how that data is shaped, and where it is routed from the server."
      - "set the server_container_url config option to point to the server container"
      - "The server receives web requests from the user's device"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4
    quotes:
      - "The Measurement Protocol has reached a mature, finalized product state and will remain operational with no plans for deprecation."
      - "we recommend building server-to-server event integrations using the Data Manager API"
      - "our central infrastructure for future data ingestion innovations"
      - "While it's possible to send events to Google Analytics solely with the Measurement Protocol, only partial reporting may be available."
      - "You can record server-to-server and offline interactions"
  - url: https://developers.google.com/data-manager/api/devguides/events/analytics/measurement-protocol/upgrade
    quotes:
      - "Supports sending events to multiple destinations in a single request."
      - "Unified data model across all Google advertising products."
      - "Uses a fast-fail model."
      - "Only reports errors for test requests sent to the validation server."
  - url: https://developers.google.com/data-manager/api/devguides/events/analytics/measurement-protocol/upgrade/field-mappings
    quotes:
      - "The Data Manager API requires OAuth credentials instead of an api_secret."
      - "Use Diagnostics to retrieve the status of your upload as well as errors and warnings for individual events during downstream processing"
      - "no events are processed and you will need to resolve the error and retry the request"
  - url: https://developers.google.com/data-manager/api/limits
    quotes:
      - "You need a Google Cloud project to use the Data Manager API."
      - "2,000 Event resources in the events list"
      - "limits of 100,000 requests per day and 300 requests per minute"
  - url: https://developers.google.com/data-manager/api/reference
    quotes:
      - "2026-05-07 v1.6"
      - "Added support for sending any web or app event to Google Analytics that isn't a reserved event."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events?client_type=gtag
    quotes:
      - "The endpoint returns this status code even if the payload contains errors"
  - url: https://developers.google.com/data-manager/api/devguides/events/analytics/recommended-custom-events
    quotes:
      - "While it's possible to send events to Google Analytics solely with the Data Manager API, only partial reporting might be available."
order: 12
---

| | Tagging server[^1] | Measurement Protocol[^2] | Data Manager API[^3] |
|---|---|---|---|
| What it does | The browser sends events to your server, which passes them to Google | Your backend sends events to GA4 | Your backend sends events to GA4 and other Google products |
| Use it to | Control what reaches Google, remove fields, feed several tools | Record refunds, renewals, offline sales | The same, with bad requests rejected |
| You need | A server, on Google Cloud or elsewhere | A secret key | A Google Cloud project[^5] and OAuth credentials[^4] |

None of them replaces the browser tag or app SDK. Google warns that a property fed only by the Measurement Protocol[^2] or only by the Data Manager API[^8] may get only partial reporting.

## Tagging server

This is server-side Google Tag Manager. The web tag sends to an address you control, set with `server_container_url`, and a container there forwards to GA4.[^1] Setup belongs to [Google Tag Manager](doc:google-tag-manager); the idea is explained in [server-side tracking](doc:concepts/tracking/server-side-tracking).

It is worth it when you need to strip personal data before it reaches Google, or feed several destinations from one stream. It is not a way around consent, and the visitor's browser or app must still send the events.

## Measurement Protocol or Data Manager API

Google says the Measurement Protocol is finished, will keep working, and has no planned shutdown. It recommends the Data Manager API for new integrations and will put new features there.[^2] That API has accepted any GA4 web or app event that is not reserved since version 1.6 of May 7, 2026.[^6]

- Choose the **[Measurement Protocol](doc:google-analytics/setup/measurement-protocol)** for a handful of event types and a quick start. Its weakness is silence: it answers "success" even when the payload contains errors.[^7]
- Choose the **Data Manager API** for a new, larger integration. It rejects a bad request with an error, and can send one request to several destinations.[^3] It takes 2,000 events per request. The limits are 300 requests a minute and 100,000 a day per Cloud project.[^5] The strictness has a cost: when a request fails, for example because a required field is missing, none of its events are processed. An accepted request can still contain events that fail later, so check its diagnostics.[^4] Google's [field mapping](https://developers.google.com/data-manager/api/devguides/events/analytics/measurement-protocol/upgrade/field-mappings) shows how the two compare.

For orders already in a database or CRM, there may be no need for code. See [orders the tag missed](doc:google-analytics/setup/ecommerce#orders-the-tag-missed).

### Check a partial upload

Suppose you split 2,500 events into two Data Manager API requests, one with 2,000 events and one with 500.[^5] The first request is accepted. The second is rejected for a missing required field.

| Request | Next step |
|---|---|
| First 2,000 | Check diagnostics for individual failures and warnings before replaying any events.[^4] |
| Remaining 500 | Fix the missing field and retry the rejected request. A request-level rejection means none of those 500 events were processed.[^4] |

Keep the source record IDs for each batch so you can trace the affected records. With Measurement Protocol, use the [validation endpoint](doc:google-analytics/setup/measurement-protocol#4-test-it) to check the body first. A successful HTTP response from the live endpoint alone cannot distinguish these cases.[^7]
