---
title: Event API (server-side)
summary: Send events from your server to pixel-s2s.mathtag.com, or in batches of up to 100 with a separate key. You need a MediaMath cookie ID, device ID or universal ID for the event to work in retargeting or attribution.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/guides/audience-onboarding
    quotes:
      - 'server-side events are processed like events from a MediaMath JavaScript or image tag'
      - 'Individual event collection, recommended for server-side tag manager integrations'
      - 'recommended for CDPs, DMPs, visitation measurement, and other offline conversion event collection in bulk'
      - 'https://pixel-s2s.mathtag.com/event/img?mt_id=(pixel_id)&mt_adid=(advertiser_id)&mt_uuid=(browser or device ID)&source=s2s'
      - "You'll append &source=s2s to every record produced"
      - 'you can use the same Pixel ID for your browser and server-side events'
      - 'Advertiser ID (mt_aid) is a required parameter and an integer.'
      - 'real-time server-side event collection: 1k QPS'
      - '10 QPS Up to 5 concurrent requests 50k total requests per day, per Batch event API key'
      - 'this key is separate from the Client ID & Secret used to authenticate with other MediaMath APIs'
      - 'Mapping ID (1 per MathTag ID)'
      - 'submit a request to support@mediamath.com for a new API key'
      - 'up to 100 events per request'
      - 'Use: https://ingest-default.prod.octane.mediamath.com/v1/events'
      - 'Version (version) is a required parameter and an integer. Set this to 4.0.'
      - 'The advertiser_id is tied to your mapping id and cannot be changed once the mapping is created.'
      - 'You can override it per record using the mt_adid attribute'
      - 'or Universal IDs (1P IDs)'
      - 'Format: standard GUID (128-bit hexadecimal: 8-4-4-4-12)'
      - 'mt_uuid is required for all use cases except when mt_ip is specified.'
      - 'This generated ID will not be used for retargeting and attribution.'
      - 'Do not use private IP ranges'
      - 'UNIX timestamp. Overwrites transaction timestamp. Historical timestamps are subject to event processing rules.'
      - '10-digit epoch (seconds)'
      - 'Missing or invalid x-api-key'
      - 'Mapping ID does not exist'
      - 'Content-Type is not application/json'
      - 'Request missing required fields'
      - 'confirm they have been received in the MediaMath platform'
  - url: https://apidocs.mediamath.com/guides/syncing
    quotes:
      - 'the provider can refer to a user by a MediaMath Unique User ID (MM UUID)'
      - 'MediaMath will provide a sub domain to replace “example-domain” with once an agreement permitting syncing is signed.'
order: 3
---

The Event API takes events from your server and treats them like fires of a pixel on your site.[^1] Use it for offline sales, a server-side tag manager or a customer data platform.

## The ID decides whether it is worth doing

Each event needs `mt_uuid`: a MediaMath cookie ID, a mobile advertising ID, a connected TV device ID or, in the batch API, a universal ID. It has to be in GUID format.[^1] Your own customer number will not do.

You can send an IP address (`mt_ip`) in its place. MediaMath then makes up a random ID, which it does not use for retargeting or attribution.[^1] The event is accepted, but it never becomes a conversion for a campaign.

To get MediaMath cookie IDs for web visitors, you need a sync tag, and MediaMath sets that up only after an agreement is signed.[^2] Settle this first. An advertiser with only order numbers and email addresses should ask MediaMath what it can match before writing any code.

## Send single events

```text
POST https://pixel-s2s.mathtag.com/event/img?mt_id=PIXEL_ID&mt_adid=ADVERTISER_ID&mt_uuid=USER_ID&source=s2s
```

The format is from MediaMath's guide and was not run. `source=s2s` is required. The limit is 1,000 requests per second.[^1]

The guide's parameter lists call the advertiser ID `mt_aid`, but its request URL uses `mt_adid`.[^1] Use `mt_adid`, which the browser tag uses too, and confirm with a test event.

## Send batches

Ask support for a **batch event API key**, which is not the same as your API client ID and secret, and a **mapping ID** for each pixel. The mapping turns your field names into MediaMath's.[^1]

Send JSON to `https://ingest-default.prod.octane.mediamath.com/v1/events`, with the key in an `x-api-key` header and up to 100 events per request:[^1]

```json
{
  "events": [
    {
      "version": 4.0,
      "type": "event",
      "mapping_id": "MAPPING_ID",
      "advertiser_id": 123456,
      "attributes": [
        {
          "mt_id": "PIXEL_ID",
          "mt_uuid": "00000000-0000-0000-0000-000000000000",
          "order_id": "ORDER-12345"
        }
      ]
    }
  ]
}
```

Adapted from MediaMath's sample and not run. For one event, send the inner object to `/v1/event`.

Each key is limited to 10 requests per second, 5 at a time and 50,000 a day.[^1] Full batches use up the daily limit far more slowly than single events.

`advertiser_id` is fixed to the mapping. To send for another advertiser, set `mt_adid` on the record.[^1]

## Optional fields

| Field | Use |
|---|---|
| `mt_ts` | When the event happened, in Unix seconds. MediaMath applies its own rules to old timestamps and does not publish them, so ask how late a sale may arrive |
| `mt_ip` | The visitor's public IPv4 address, not your server's or a private one |
| `v1`, `order_id` and others | Order details. See [pass values](doc:mediamath/setup/install#pass-values) |

These come from the same guide.[^1]

## Errors from the batch endpoint

| Code | Cause |
|---|---|
| 400 | A required field is missing, or the mapping ID does not exist |
| 403 | The `x-api-key` header is missing or wrong |
| 415 | `Content-Type` is not `application/json` |
| 429 | Over the rate limit |

A 200 only means that the event was received.[^1] Check the pixel's loads in the platform as well.

## Running it beside the browser pixel

You may use the same pixel ID for both.[^1] MediaMath documents no event ID to pair a browser fire with a server copy of the same order. The only documented protection is the [deduplication window](doc:mediamath/setup/track-events#raise-the-deduplication-window). Send each conversion one way or the other, not both.
