---
title: Conversions API
summary: Send events from your server with a POST to graph.facebook.com/{version}/{dataset_id}/events, using an access token from Events Manager, alongside the pixel and with matching event IDs.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
  - https://developers.facebook.com/docs/graph-api/changelog/
  - https://www.make.com/en/blog/facebook-conversions-api
order: 4
---

The Conversions API receives events from your server instead of the visitor's browser. Ad blockers, browser tracking limits and closed tabs do not stop it, and it can send events the browser never sees, such as a refund, a renewal or a phone sale. Meta recommends it alongside the pixel, not instead of it. It was called the Server-Side API until mid-2020.

## Choose how to connect

| Route | Suits |
|---|---|
| A partner integration (shop platforms, tag managers, CRMs) | Most sites. Set up from Events Manager, little or no code |
| Server-side tag manager | Sites already running one |
| Direct integration | Custom stacks. Meta's Business SDKs for PHP, Node.js, Java, Python and Ruby hash data for you |

The rest of this page covers a direct integration. The pair pages for your platform say what its own integration does and misses.

## 1. Get an access token

Open [[fact:meta-ads#capi_token_path]]. The link appears only to people with the apps and integrations permission on the business portfolio. Meta creates a Conversions API app and system user for you, with no app review.

Treat the token as a password. Keep it on the server, never in page code.

## 2. Send an event

```bash
curl -X POST "https://graph.facebook.com/v27.0/PIXEL_ID/events?access_token=ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "data": [{
      "event_name": "Purchase",
      "event_time": 1765900000,
      "event_id": "ORDER-1234",
      "action_source": "website",
      "event_source_url": "https://www.example.com/checkout/thanks",
      "user_data": {
        "em": ["<sha256 of lowercased email>"],
        "client_ip_address": "203.0.113.10",
        "client_user_agent": "Mozilla/5.0 ...",
        "fbp": "fb.1.1765899000000.1234567890",
        "fbc": "fb.1.1765899000000.IwAR..."
      },
      "custom_data": {"currency": "USD", "value": 123.45}
    }]
  }'
```

This follows Meta's documented request shape and has not been run against a live dataset. Replace every placeholder; the `em` value must be a real SHA-256 hash, and `event_time` must be recent. The latest API version is [[fact:meta-ads#graph_api_version]]. Each version works for at least two years.

## Required fields for website events

| Field | Notes |
|---|---|
| `event_name` | A [standard event](doc:meta-ads/reference/events) or your own name. Must match the pixel's name for deduplication |
| `event_time` | Unix time in seconds, when it happened. No older than [[fact:meta-ads#capi_max_age]], or the whole request fails. Store purchases may be up to 62 days old |
| `action_source` | `website` here. Others: `app`, `email`, `phone_call`, `chat`, `physical_store`, `system_generated`, `business_messaging`, `other` |
| `event_source_url` | The page address. Required for website events |
| `user_data` | At least one identifier. `client_user_agent` is required for website events. See [match quality](doc:meta-ads/setup/match-quality) |
| `event_id` | Optional to the API, but without it [deduplication](doc:meta-ads/setup/deduplication) is unreliable |

`custom_data` carries `value`, `currency`, `contents` and the other [parameters](doc:meta-ads/reference/events#parameters).

## Batching and retries

One request can carry [[fact:meta-ads#capi_batch_limit]]. Meta asks for events as they happen, ideally within an hour. If a batch has an invalid event, the request returns an error but valid events with an `event_id` are stored, so the fixed batch can be sent again without counting twice.

## Test, then go live

1. Open [[fact:meta-ads#test_events_path]] and copy the test code.
2. Add `"test_event_code": "TEST12345"` at the top level of the body, beside `data`.
3. Send an event and watch it arrive. Events sent with a test code are **not** discarded; they count in reporting.
4. Remove the test code.

Events normally show in the dataset's overview within 20 minutes. The overview lists received, deduplicated and processed events by connection method.

## What goes wrong

- **Wrong pixel ID.** Server events must go to the same dataset as the pixel.
- **IP and user agent of your server.** Send the visitor's, taken from the original request. Behind a proxy, read the forwarded header.
- **Unhashed contact details.** Email, phone, name and address must be normalized and hashed. IP, user agent, `fbp` and `fbc` must not be.
- **Batch sent days later.** One event over the age limit rejects the whole batch.
