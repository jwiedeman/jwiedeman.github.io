---
title: Conversions API
summary: Send web, app and offline events server to server to capi.spotify.com with a long-lived token and connection ID from Ads Manager; include event_id so Spotify can drop events the pixel also sent.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.spotify.com/documentation/ads-api/guides
  - https://adshelp.spotify.com/s/article/Spotify-Conversions-API-US
  - https://adshelp.spotify.com/HelpCenter/s/article/Conversions-API-for-Google-Tag-Manager-US
  - https://zernio.com/spotify-ads
order: 4
---

The Spotify Conversions API (CAPI) is in beta. Use it for purchases your server confirms, app events, and offline sales.

## Get credentials

1. In Ads Manager: **[[fact:spotify-ads#events_path]] → Conversions API**. Submit the form to get a **connection ID** (a UUID).
2. On the same screen, **Generate Token**. The token does not expire. You can hold three at a time; delete one to make a fourth. A token only works with connection IDs of the business that created it.

Both steps are also available through the Ads API.

## Send events

[[fact:spotify-ads#capi_endpoint]]

```bash
curl --request POST \
  --url https://capi.spotify.com/capi-direct/events/ \
  --header 'Authorization: Bearer <CAPI_TOKEN>' \
  --header 'Content-Type: application/json' \
  --data '{
    "conversion_events": {
      "capi_connection_id": "<CONNECTION_ID>",
      "events": [{
        "event_name": "PURCHASE",
        "event_id": "ORDER-12345",
        "event_time": "2026-12-16T12:34:56.000Z",
        "action_source": "WEB",
        "user_data": {
          "ip_address": "203.0.113.12",
          "hashed_emails": ["<sha256 of trimmed lowercase email>"]
        },
        "event_details": { "currency": "USD", "amount": 100.0 }
      }]
    }
  }'
```

Adapted from Spotify's developer guide. Not run.

- At least one identifier: IP address, device ID, or SHA-256 hashed email or phone. Spotify recommends sending IP and device ID together.
- `event_time` should be the exact time; it is used for deduplication and attribution.
- Set `opt_out_targeting: true` to use an event for measurement but not retargeting.
- On a 5xx error retry with backoff; on a 4xx check the payload and token.

Field details are in the [events reference](doc:spotify-ads/reference/events#conversions-api-fields).

## Deduplication with the pixel

Create the dataset as **Spotify Pixel and Conversions API**, and send the same `event_id` from the pixel and the server for the same action. Spotify then counts it once. The help center does not say how long it remembers IDs.

## Server-side Google Tag Manager

Spotify's **Spotify CAPI 3P Integration Tag** template runs in a GTM server container. Automatic provisioning needs billing account access and project creator permission in your Google Cloud organization; otherwise someone with those rights must set up Cloud Run by hand.

One integration partner, Zernio, reports that Spotify has no test mode for CAPI. We found no test mode in Spotify's own docs either, so check a new integration with a small number of real events.
