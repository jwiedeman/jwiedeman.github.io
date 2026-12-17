---
title: Real-Time Conversion Events API
summary: Post conversion events as JSON to insight.adsrvr.org/track/realtimeconversion with no authentication, identifying each user by TDID, UID2 or a device ID; GTM server-side has an official template.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/CookieRealTimeIDTag
  - https://github.com/thetradedesk/conversion-events-server-side-googletagmanager
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
order: 4
---

The universal pixel already sends its events to this API from the browser. You call it yourself when the conversion happens somewhere the pixel cannot see: a server, a payment callback, an app backend.

## Send an event

[[fact:the-trade-desk#rtc_endpoint]], with `Content-Type: application/json`. No authentication is required.

```json
{
  "data": [
    {
      "adv": "ADVERTISER_ID",
      "pixel_id": "UPIXEL_ID",
      "event_name": "purchase",
      "order_id": "ORDER-12345",
      "value": 25.97,
      "currency": "USD",
      "referrer_url": "https://www.example.com/checkout/complete",
      "client_ip": "203.0.113.7",
      "adid": "00000000-0000-0000-0000-000000000000",
      "adid_type": "TDID"
    }
  ]
}
```

Not run. Field meanings are in the [events reference](doc:the-trade-desk/reference/events).

- Up to [[fact:the-trade-desk#rtc_request_limit]] per request, with no limit on the number of events.
- Partial success: a bad event returns an error in `EventResponses` while the rest are accepted. A null top-level message means the request itself was fine.
- Send events as they happen.

## The user ID is what makes it count

An event without a user ID cannot be used for attribution or audiences. Choose the best you have:

| ID | Where it comes from |
|---|---|
| TDID | The Trade Desk's cookie on `adsrvr.org`. Your server cannot read it directly |
| UID2 token | Generated from the user's email through the UID2 service |
| Device ID | IDFA, AAID and similar, from apps |
| RampID | LiveRamp, mapped for The Trade Desk |

To get the TDID to your server, The Trade Desk offers a **real-time ID tag**: a script that asks `adsrvr.org` for the visitor's TDID and writes it to a first-party cookie, `ttd_TDID` by default, refreshed every seven days in Trade Desk's example. Your server or server-side tag reads that cookie and sends it as `adid`. You need a cookie partner ID from The Trade Desk to use it.

## Server-side Google Tag Manager

The Trade Desk publishes a server-side tag template on GitHub, imported into a server container through **Templates → Tag Templates → New → Import**. It supports both URL mapping (advertiser ID plus universal pixel ID) and event mapping (merchant ID plus event tracker ID); send one pair, not both. Map the `ttd_TDID` cookie, the visitor IP from `ip_override` and the page location from your GA4 events.

## Sending the same conversion twice

The public docs we read do not describe how The Trade Desk deduplicates an event sent by both the pixel and the API. Until your account team confirms it, send each conversion through one route only, and include `order_id` on purchases.
