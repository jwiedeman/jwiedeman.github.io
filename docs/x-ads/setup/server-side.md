---
title: Conversion API
summary: Send web conversions from your server to X's measurement/conversions endpoint with the event ID, a click ID or hashed email or phone, and the same conversion_id the pixel sent.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
order: 3
---

## What you need first

1. An **X developer account** and **Ads API access**, requested through X's form. X approves subscription-plan applicants immediately. Use the company's handle, because developer credentials cannot be moved to another handle later.
2. An **access token** for a handle with **Account administrator** or **Ad manager** access on the ads account. The handle that owns the developer app gets a personal token in the Developer Console; other handles need a 3-legged OAuth flow. Tokens do not expire but can be revoked.
3. An **event** in Events Manager, created with "Install with Conversion API" or, for deduplication, the existing pixel event.

If you run a Google Tag Manager server container, X's official **X Ads Conversion API** template does this without request code, and needs only the pixel ID, token and event ID.

## Send an event

Requests use OAuth 1.0a signing, so they are normally sent through a library or `twurl` rather than a plain header. This body follows X's example; we did not run it.

```http
POST https://ads-api.x.com/12/measurement/conversions/PIXEL_ID
Content-Type: application/json

{
  "conversions": [{
    "conversion_time": "2026-12-16T01:14:00.603Z",
    "event_id": "tw-xxxxx-yyyyy",
    "identifiers": [
      { "twclid": "<value from the landing URL>" },
      { "hashed_email": "<sha256 of trimmed email>" },
      { "ip_address": "203.0.113.7", "user_agent": "<visitor's browser user agent>" }
    ],
    "value": "25.00",
    "number_items": 2,
    "conversion_id": "ORDER-10001",
    "contents": [{ "content_id": "SKU-123", "content_price": 12.5, "num_items": 2 }]
  }]
}
```

The endpoint's version number changes over time; check the current version in X's API reference.

## Identifiers

| Identifier | Format | Hash |
|---|---|---|
| `twclid` | As received in the URL | No |
| `hashed_email` | Trim leading and trailing spaces, SHA-256 without salt | Yes |
| `hashed_phone_number` | E.164, SHA-256 without salt | Yes |
| `ip_address`, `user_agent` | Plain | No |

At least one of click ID, email or phone is needed. IP address and user agent only count alongside another identifier. More identifiers raise the match rate, and X recommends always sending the click ID when you have it.

## Deduplication

When the pixel and the server send the same conversion, use the same **event ID** and the same **conversion ID** on both. The conversion ID is per occurrence: an order number or a generated UUID. Different conversions on each side need no ID.

## Limits

[[fact:x-ads#capi_rate_limit]]. Check for HTTP 200 and retry on errors; the response returns `conversions_processed` and a `debug_id`.

## Privacy

The API has no consent field. X's guide says your server must leave out events from people who opted out of tracking or of the sale of their data.
