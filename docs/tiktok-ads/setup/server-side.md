---
title: Events API
summary: Send conversions from your server to TikTok's Events API alongside the pixel, with the same event name and event_id so TikTok counts each one once.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/events-api
    quotes:
      - 'we recommend having an Events API integration with your existing Pixel integration'
      - 'Connectivity issues and browser inconsistency can impact conversions reported via Pixel.'
  - url: https://ads.tiktok.com/resources/help/article/getting-started-events-api
    quotes:
      - 'Third-party Commerce Partner Integration like Shopify and WooCommerce.'
      - 'such as Customer Data Platforms (CDPs), Tag Managers, and CRMs'
      - 'Direct API integration if you require more control of data management'
      - 'There are two ways to generate an access token for Events API.'
  - url: https://github.com/tiktok/gtm-template-eapi/blob/main/template.js
    quotes:
      - 'const url = "https://business-api.tiktok.com/open_api/v1.3/event/track/";'
      - '"Access-Token": accessToken'
      - 'event_time: Math.floor(getTimestampMillis() / 1000)'
      - 'if (data.pixel_code) body.event_source_id = data.pixel_code;'
      - 'if (_phone) user.phone = hash(_phone, true);'
      - 'if (ttp) user.ttp = ttp;'
      - 'if (eventData.user_agent) user.user_agent = eventData.user_agent;'
      - 'if (data.test_event_code) body.test_event_code = data.test_event_code;'
      - '"max-age": 2592000, // 30 days'
      - 'body.data = [bodyData];'
  - url: https://posthog.com/docs/cdp/destinations/tiktok-ads
    quotes:
      - 'Switch to the Settings tab and your Pixel ID will be listed as ID.'
      - 'You can create an access token by clicking Generate Access Token.'
  - url: https://www.rudderstack.com/docs/destinations/streaming-destinations/tiktok-ads/cloud-mode/
    quotes:
      - 'properties.limited_data_use limited_data_use'
      - 'context.userAgent must contain the original end-user browser user agent string'
      - 'Do not pass a server, proxy, CDN, or other infrastructure user agent'
  - url: https://docs.tealium.com/server-side-connectors/tiktok-events-connector
    quotes:
      - 'WEB APP OFFLINE CRM'
      - 'Send test events to exclude them from production data in TikTok Events Manager (TTEM).'
      - 'TikTok uses the first event and discards any later events received within forty-eight hours of the first event.'
      - 'If a later event is received within five minutes of the first event, TikTok merges its data into the first event.'
      - 'Include country code with + and remove any other characters'
  - url: https://github.com/rudderlabs/rudder-transformer/blob/develop/src/v0/destinations/tiktok_ads/config.js
    quotes:
      - 'const maxBatchSizeV2 = 1000;'
      - 'tiktok docs for max batch size for events 2.0'
  - url: https://ads.tiktok.com/help/article/event-deduplication
    quotes:
      - 'with the identical event and event_id parameters arriving after 5 minutes and within a 48-hour window from the first event'
      - 'Deduplication is required if you share the same events through the Pixel and the Events API'
  - url: https://segment.com/docs/connections/destinations/catalog/tiktok-conversions/
    quotes:
      - 'TikTok will recognize this parameter as a request for limited data processing, and will limit its processing activities accordingly if the event shared occurred in an eligible location.'
      - 'The ttclid is valid for 7 days.'
      - 'TikTok maintains this integration.'
order: 3
---

The pixel misses some conversions because of connection problems and browser differences. The Events API sends events from your server, and TikTok recommends it next to the pixel, not instead of it.[^1]

## Ways to connect

| Route[^2] | For |
|---|---|
| Commerce partner (Shopify, WooCommerce and others) | Shops on those platforms |
| Data partner (customer data platform, tag manager, CRM) | Teams that already send events through one. TikTok publishes a [server-side template](https://github.com/tiktok/gtm-template-eapi) for Google Tag Manager |
| Direct integration | Teams that want full control and can maintain code |

## Direct integration

You need the pixel ID and an access token. PostHog's guide finds both in Events Manager: open the pixel, go to **Settings**, copy the ID and click **Generate Access Token**.[^4] TikTok says there is a second way to get a token.[^2]

TikTok's API reference is drawn by script and our checker cannot read it. This request copies the structure of TikTok's own server-side template.[^3] It was not run.

```http
POST https://business-api.tiktok.com/open_api/v1.3/event/track/
Access-Token: YOUR_ACCESS_TOKEN
Content-Type: application/json

{
  "event_source": "web",
  "event_source_id": "CXXXXXXXXXXXXXXXXXXX",
  "data": [{
    "event": "Purchase",
    "event_time": 1797940800,
    "event_id": "ORDER-10001",
    "user": {
      "email": "<sha256 of trimmed lowercase email>",
      "phone": "<sha256 of E.164 phone>",
      "ttclid": "<click ID>",
      "ttp": "<value of the _ttp cookie>",
      "ip": "203.0.113.7",
      "user_agent": "<the visitor's browser user agent>"
    },
    "properties": {
      "currency": "USD",
      "value": 25.00,
      "contents": [{ "content_id": "SKU-123", "content_type": "product", "quantity": 2, "price": 12.5 }]
    },
    "page": { "url": "https://www.example.com/thank-you" }
  }]
}
```

- `event_time` is in seconds, not milliseconds.[^3]
- Hash `email`, `phone` and `external_id` with SHA-256. Send `ttclid`, `ttp`, `ip` and `user_agent` as they are.[^3]
- Phone numbers need the plus sign and country code, with no spaces or dashes, before you hash them.[^6]
- Send the visitor's own user agent. Your server's or your CDN's is useless for matching.[^5]
- `event_source` can also be app, offline or CRM, each with its own kind of source ID.[^6]
- One request can carry several events in `data`. RudderStack's connector sends up to 1,000 and cites TikTok's documentation for that number.[^7]
- While testing, add `test_event_code` from the **Test events** tab at the top level of the body.[^3] It keeps test events out of your real data.[^6] Remove it before you go live.

## Keep the click ID

An order may be confirmed long after the click, so save the `ttclid` with the visitor's session or cart. Do not rely on the pixel's cookie, which [may last only a day](doc:tiktok-ads/setup/consent#cookies-the-pixel-sets). TikTok's server-side template sets its own `ttclid` cookie for 30 days.[^3] The Segment integration, which TikTok maintains, says the click ID is valid for 7 days,[^9] so an older one may no longer match.

## Deduplication

Send the same event name and `event_id` from the pixel and the server.[^8] TikTok keeps the first copy.[^8] According to Tealium, a second copy that arrives within 5 minutes has its extra details merged into the first, such as an email address the pixel did not have. One that arrives later, up to [[fact:tiktok-ads#dedup_window]], is discarded.[^6] So send the server event promptly, or its better customer details are wasted.

If the pixel and the server send different events, no ID is needed.

## Consent

The pixel's [consent commands](doc:tiktok-ads/setup/consent) do not reach your server. If a visitor refused, your own code must hold the event back. The nearest thing in the API is `limited_data_use`, a flag[^5] that asks TikTok to limit its processing in the places where that applies.[^9] It is a request about processing, not a substitute for consent.
