---
title: "Server-side tracking"
summary: Send events from your servers with a Mixpanel library or the /import API, with a unique $insert_id on each event so retries are not counted twice.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/reference/import-events
    quotes:
      - 'We accept up to 2000 events and 10MB uncompressed per request.'
      - 'We support Content-Type application/json or application/x-ndjson'
      - '/import requires an Owner or Admin Service Account.'
      - 'You can provide your token as the basic auth username value with an empty password.'
      - 'If some events pass validation and others fail, Mixpanel will ingest the events that pass validation.'
      - 'Each event must contain an event name, time, distinct_id, and $insert_id.'
      - 'We will reject events with time values that are before 1971-01-01 or more than 1 hour in the future as measured on our servers.'
      - 'Unix epoch, in seconds or milliseconds (integer or float)'
      - 'RFC 3339 / ISO 8601 string'
      - 'If the event is not associated with any user, set distinct_id to the empty string.'
      - 'we disallow the following values for distinct_id'
      - '$insert_ids must be ≤ 36 bytes and contain only alphanumeric characters or "-".'
      - 'we have a rate limit of 2GB of uncompressed JSON/minute or ~30k events per second'
      - 'Please do not retry validation errors (400 status code), as they will consistently fail and count toward the rate limit.'
      - 'In the rare event that our API returns a 502 or 503 status code, we recommend employing the same exponential backoff strategy as with 429s.'
      - 'the IP address of the request will be used to parse for geolocation'
  - url: https://docs.mixpanel.com/reference/track-event
    quotes:
      - 'we recommend using /import for server-side integrations as it is more scalable and supports ingesting historical data'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'The /track endpoint will only validate events with timestamps within the last 5 days of the request.'
      - 'Below is a complete nginx reference configuration that proxies all Mixpanel traffic'
      - 'ad-blockers may still block the async module scripts loaded from cdn.mxpnl.com'
  - url: https://docs.mixpanel.com/reference/ingestion-api
    quotes:
      - 'Projects with EU or India data residency must send requests to the matching regional host.'
  - url: https://docs.mixpanel.com/changelogs
    quotes:
      - 'While forwarding is active, these EU projects won''t get a 403'
      - 'Starting December 14, 2026, the Ingestion API /import endpoint will return a 403 response code when you send data to an ingestion server that doesn''t match your project''s data residency.'
  - url: https://docs.mixpanel.com/reference/event-deduplication
    quotes:
      - 'If all four of these properties are identical across two or more events, Mixpanel considers them duplicates and shows only one of them in your reports.'
      - 'The $insert_id should be a randomly generated, unique value for each event to ensure proper deduplication.'
      - 'Raw event export will contain all data as they were ingested, without any deduplication.'
      - 'timestamp does not need to match exactly, just the same calendar day'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/server-side-best-practices
    quotes:
      - 'This doesn''t happen automatically with server-side tracking, but it''s easy to add these properties yourself.'
      - 'without it, classification uses the user agent of your server''s HTTP library instead of your end user''s'
      - 'Since this is not automatic for server-side implementations, these properties will need to be added manually to tracked events.'
      - 'Mixpanel''s server-side SDKs and HTTP API do not generate IDs automatically'
  - url: https://docs.mixpanel.com/docs/what-to-track
    quotes:
      - 'Frontend event tracking (especially on the web) loses between 15% and 30% of events.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/choosing-the-right-method
    quotes:
      - 'Unreliable, due to ad-blockers. You may lose events for 30-50% of your users.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/warehouse-connectors
    quotes:
      - 'Warehouse Connectors are available on paid plans.'
      - 'you can sync data from data warehouses like Snowflake, BigQuery, Databricks, Redshift, and Postgres to Mixpanel'
  - url: https://docs.mixpanel.com/docs/tracking-methods/first-party-domains
    quotes:
      - 'First-Party Domains are available on the Enterprise plan.'
      - 'A first-party domain does not serve Mixpanel''s CDN assets from cdn.mxpnl.com.'
order: 6
---

To track events in Mixpanel from a server, send them to the `/import` endpoint, with a unique `$insert_id` on each event,[^1] or use one of its server libraries.

Mixpanel advises sending as much as you can from your servers, because browsers lose events to ad blockers. Its own pages give different figures: one says 15% to 30% of events,[^8] another says events for 30% to 50% of users.[^9] Treat both as a vendor's estimate.

The price is that you add for yourself what the browser SDK adds for free: browser, device, referrer, UTM tags, visitor location and IDs.[^7]

## Choose an endpoint

| Endpoint | Use for | Auth | Age of events |
|---|---|---|---|
| `/track` | Live events; the browser SDK uses it | Project token | Up to [[fact:mixpanel#track_window]] old[^3] |
| `/import` | Servers and history; Mixpanel recommends it for servers[^2] | Service account (Owner or Admin), or the project token | Any date from 1971[^1] |

Both live under `https://api.mixpanel.com`, or the [EU or India host](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects) if the project is there.[^4] Since December 14, 2026, `/import` answers 403 when the host does not match the project's region, except for the few EU projects whose [forwarding was extended](doc:mixpanel/history/timeline#the-product).[^5]

`/import` takes [[fact:mixpanel#import_batch]], as JSON or newline-delimited JSON. Add `strict=1` so that a bad event returns a 400 with the reason. The valid events in the same batch are still stored, so do not resend the whole batch.[^1]

## A minimal /import call

```bash
curl -X POST "https://api.mixpanel.com/import?strict=1" \
  -u "YOUR_PROJECT_TOKEN:" \
  -H "Content-Type: application/json" \
  -d '[{"event":"Subscription Renewed","properties":{
        "time":1797000000,
        "distinct_id":"USER_ID",
        "$insert_id":"9f1c2d3e-0000-4000-8000-000000000001",
        "plan":"pro"}}]'
```

This follows the documented format; we have not run it. The token goes in as the username with an empty password.[^1]

## Required fields

Every `/import` event needs an event name, `time`, `distinct_id` and `$insert_id`. Time can be seconds or milliseconds since 1970, or an ISO 8601 string. Events dated more than an hour in the future are refused.[^1]

Mixpanel rejects placeholder IDs such as `null`, `undefined`, `anonymous`, `0` and `-1`. For events that belong to nobody, send an empty string.[^1]

## Stop duplicates

Mixpanel treats two events as one when the event name, `distinct_id`, `time` and `$insert_id` all match.[^6] Create a random `$insert_id` of at most 36 letters, digits and hyphens[^1] when the event happens, store it with the event, and send the same one on every retry.

Two traps:

- Reusing an `$insert_id` for a different event can delete data. A background process can also merge events with the same name, user and `$insert_id` on the same calendar day, even if the times differ. When it runs is not guaranteed.[^6]
- Raw exports are not deduplicated. If you copy events to a warehouse, remove duplicates there on the same four fields.[^6]

## Rate limits and retries

The limit is 2 GB of uncompressed JSON per minute, about 30,000 events a second. On 429, 502 or 503, wait and retry with growing delays. Do not retry a 400: it will fail again and still counts toward the limit.[^1]

## Add what the browser would have sent

- **Location:** set `ip` to the visitor's address. If you leave it out, Mixpanel uses the address of the request, and every visitor appears to be in your data center.[^1]
- **Browser and device:** parse the `User-Agent` header into `$browser`, `$os` and `$device`, and pass the raw header as `$mp_raw_user_agent`. Without it, Mixpanel judges bot traffic by your server's HTTP library.[^7]
- **Campaigns:** copy UTM parameters and the referrer from the request.[^7]
- **Identity:** send the same `$user_id`, and the browser's `$device_id` if you have it, so that events [belong to one person](doc:mixpanel/setup/user-id).

## Other routes in

- **Warehouse Connectors** sync tables from Snowflake, BigQuery, Databricks, Redshift or Postgres, on paid plans.[^10]
- **A proxy** on your own domain forwards browser requests to Mixpanel, which helps against ad blockers. Mixpanel publishes an nginx configuration. Proxy the script files as well as the API, or blockers may still stop Session Replay.[^3]
- **First-Party Domains** do the same without a server of your own, on Enterprise only. They do not cover the script files.[^11]
