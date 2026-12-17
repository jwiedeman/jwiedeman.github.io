---
title: Event API (server-side)
summary: Send events from your server to pixel-s2s.mathtag.com with the pixel ID, advertiser ID and a user or device ID, or post batches of up to 100 events to MediaMath's batch ingest endpoint.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/guides/audience-onboarding
order: 3
---

The Event API takes events from your server and treats them like fires of an on-site MathTag. Use it for offline conversions, server-side tag managers, CDPs, or sites where ad blockers cost you data.

## Real-time events

```text
POST https://pixel-s2s.mathtag.com/event/img?mt_id=PIXEL_ID&mt_adid=ADVERTISER_ID&mt_uuid=USER_ID&source=s2s
```

Format from MediaMath's guide; not run. Use the same pixel ID as your browser tag if you have one. Rate limit: 1,000 requests per second.

## Batch events

Ask MediaMath support for a **batch event API key** (separate from API credentials) and a **mapping ID** (one per pixel). Then POST JSON to `https://ingest-default.prod.octane.mediamath.com/v1/event`, or to `/v1/events` with up to 100 events:

```json
{
  "version": 4.0,
  "type": "event",
  "mapping_id": "MAPPING_ID",
  "advertiser_id": 123456,
  "attributes": [
    {"mt_id": "PIXEL_ID", "mt_uuid": "00000000-0000-0000-0000-000000000000", "order_id": "ORDER-12345"}
  ]
}
```

Adapted from MediaMath's sample; not run. Limits per key: 10 requests per second, 5 at once, 50,000 a day.

## Parameters

| Parameter | Required | Notes |
|---|---|---|
| `mt_id` | Yes | Event pixel ID |
| `mt_adid` | Yes | Advertiser ID. In batch, `advertiser_id` is the default and `mt_adid` overrides per record |
| `mt_uuid` | Yes, unless `mt_ip` | MediaMath cookie ID (from cookie sync), mobile advertising ID, CTV device ID or a universal ID, as a GUID |
| `mt_ip` | Recommended | Public IPv4 where the event happened. Without `mt_uuid`, a throwaway ID is generated that is not used for retargeting or attribution |
| `mt_ts` | No | Unix time in seconds, for late events |

Other attributes, such as product ID or price, are mapped through a template MediaMath supplies.

The catch: you need a MediaMath user ID to match events to people. A browser that has never synced with MediaMath has none, so purely offline events without a device ID or IP match little.
