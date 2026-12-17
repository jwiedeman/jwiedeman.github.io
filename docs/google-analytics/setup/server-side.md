---
title: Server-side options
summary: Three different things are called server-side GA4. A tagging server relays browser events; the Measurement Protocol and Data Manager API send events from your own systems.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/server-side/intro
  - https://developers.google.com/tag-platform/tag-manager/server-side/send-data
  - https://support.google.com/tagmanager/answer/15756616
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4
  - https://developers.google.com/data-manager/api/devguides/events/analytics/measurement-protocol/upgrade
  - https://developers.google.com/data-manager/api/limits
  - https://support.google.com/analytics/answer/9164320
order: 12
---

| | Tagging server | Measurement Protocol | Data Manager API |
|---|---|---|---|
| What it does | The browser sends events to your server, which passes them to Google | Your backend sends events to GA4 | Your backend sends events to GA4 and other Google products |
| Use it to | Control what reaches Google, remove fields, feed several tools | Record refunds, renewals, offline sales | The same, with real error messages |
| Access | Your own hosting | A secret key | Google Cloud project and credentials |
| You pay for | Hosting | Nothing | Nothing that we found documented |

None of them can stand alone. Without a browser tag or app SDK, sessions, traffic sources and engagement are mostly missing.

## Tagging server

This is server-side Google Tag Manager. The web tag sends to an address you control, set with `server_container_url`, and a container there forwards to GA4. Setup belongs to [Google Tag Manager](doc:google-tag-manager); the idea is explained in [server-side tracking](doc:concepts/tracking/server-side-tracking).

It is worth it when you need to strip personal data before it reaches Google, or feed several destinations from one stream. It is not a way around consent, and the visitor's browser must still run a tag.

## Measurement Protocol or Data Manager API

Google says the Measurement Protocol is finished, will keep working, and has no planned shutdown. New features go to the Data Manager API, which has accepted GA4 web and app events since May 2026.

- Choose the **[Measurement Protocol](doc:google-analytics/setup/measurement-protocol)** for a handful of event types and a quick start. Its weakness is silence: it answers "success" even when it throws the event away.
- Choose the **Data Manager API** for a new, larger integration. It rejects a bad request with an error, takes 2,000 events per request, and can also send to Google Ads. One bad event fails the whole request, and the limit is 300 requests a minute per Cloud project. Google's [field mapping](https://developers.google.com/data-manager/api/devguides/events/analytics/measurement-protocol/upgrade/field-mappings) shows how the two compare.

For orders already in a database or CRM, **Data import** can match them by order number without code. See [Ecommerce](doc:google-analytics/setup/ecommerce#orders-the-tag-missed).
