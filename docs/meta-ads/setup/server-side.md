---
title: Conversions API
summary: Turn it on in one click from Events Manager, use a platform integration, or send events from your server with a POST to graph.facebook.com/{version}/{dataset_id}/events, alongside the pixel and with matching event IDs.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/end-to-end-implementation
    quotes:
      - "you can share data directly from your server, rather than through a browser"
      - "The server can capture events that may not be tracked by the browser, such as purchases that occur on a separate website, lead conversions, or phone calls."
      - "**Redundant Setup (Recommended)**"
      - "Sending your events more than 2 hours after they occurred can cause a significant decrease in performance for ads optimized for those events."
      - "Events sent with a delay of 24 hours or more may experience significant issues with attribution and optimized ad delivery."
      - "Send events from the browser and your server to the same Meta Pixel ID."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api
    quotes:
      - "If you have a Meta Pixel on your website, you can also set up Conversions API with Meta for website events in one click from Meta Events Manager, with no code, configuration, or setup fees."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/gtm-server-side
    quotes:
      - "is written and maintained by Meta based on the Google [Custom Tag Template]"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "Business SDK examples in Python, Java, Ruby, PHP, and Node"
      - "hashing user parameters, which is done automatically in the Business SDK"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/get-started/
    quotes:
      - "Find the Conversions API section and click on the **Generate access token** link under Set up manually"
      - "The Generate access token link is only visible to users with developer privileges for the business."
      - "There is no need to go through App Review or request any permissions"
      - "Clicking Manage automatically creates a Conversions API app and Conversions API system user for you."
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
    quotes:
      - "To send new events, make a `POST` request to this API"
      - "If any `event_time` in `data` is greater than 7 days in the past, we return an error for the entire request and process no events."
      - "you should upload transactions within 62 days of the conversion"
      - "You can send up to 1,000 events in `data`."
      - "we recommend you send events as soon as they occur and ideally within an hour of the event occurring"
      - "but valid events with an `event_id` are still accepted. Fix the invalid events and resend the whole batch"
      - "every version is supported for at least two years"
      - "Events sent with `test_event_code` are not dropped. They flow into Events Manager and are used for targeting and ads measurement purposes."
      - "You need to remove it when sending your production payload."
      - "Your Pixel &gt; Test Events"
      - "There is no specific rate limit for the Conversions API."
  - url: https://developers.facebook.com/docs/graph-api/changelog/
    quotes:
      - "The latest Graph API version is:"
      - "| November 4, 2026 | TBD |"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event/
    quotes:
      - "A Unix timestamp in seconds indicating when the actual event occurred."
      - "The `event_source_url` is required for website events shared using the Conversions API."
      - "The URL should match the verified domain."
      - "while `event_id` is marked optional, it is recommended for event deduplication"
      - "This field is used to deduplicate events sent by both web (via Meta Pixel)"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/
    quotes:
      - "You must provide at least one of the following `user_data` parameters with the correct formatting in your request."
      - "The `client_user_agent` is required for website events shared using the"
      - "Always provide the real IP address to ensure accurate event reporting."
      - "Our systems are designed to not accept customer information that is unhashed Contact Information"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/verifying-setup/
    quotes:
      - "You should be able to verify them within 20 minutes after they were sent."
      - "you will see the number of events we received before they are deduplicated, discarded due to consent controls and other policies, or processed"
      - "Under **Connection Method**, you see the channel in which that event was sent."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/support
    quotes:
      - "If the event payload is valid, a `2xx HTTP` response code is returned. If invalid, a `4xx HTTP` response code is returned"
      - "We recommend retrying the request in cases where the response indicates a non-client error, such as a timeout."
      - "we recommend setting a timeout of 1500 milliseconds on the request"
order: 4
---

The Conversions API receives events from your server instead of the visitor's browser,[^1] so ad blockers and closed tabs do not stop it. It can also send events the browser never sees, such as a phone sale.[^1] Meta recommends it alongside the pixel, with the same events sent by both.[^1]

## Choose how to connect

| Route | Suits |
|---|---|
| **Conversions API with Meta**: one click in Events Manager, no code and no setup fee[^2] | Sites that already have the pixel and only need website events |
| A partner integration (shop platforms, tag managers, CRMs) | Sites whose platform has one. Check which events it sends |
| Server-side Google Tag Manager, with a tag that Meta maintains[^3] | Sites already running a server container |
| Direct integration | Custom stacks, and events from outside the website. Meta's Business SDKs for PHP, Node.js, Java, Python and Ruby hash data for you[^4] |

The rest of this page covers a direct integration. The pair pages for your platform say what its own integration does and misses.

## 1. Get an access token

Open [[fact:meta-ads#capi_token_path]]. The link appears only to people with developer privileges,[^5] now called [apps and integrations](doc:meta-ads/admin/roles#on-the-business-portfolio). No app review is needed. To have Meta create the app and system user behind it, click **Manage integrations** on the **Overview** tab, then **Manage** beside Conversions API.[^5]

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

This follows Meta's documented request shape[^6] and has not been run against a live dataset. Replace every placeholder; the `em` value must be a real SHA-256 hash, and `event_time` must be recent. The latest API version is [[fact:meta-ads#graph_api_version]].[^7] For the Conversions API, each version works for at least two years.[^6]

## Required fields for website events

| Field | Notes |
|---|---|
| `event_name` | A [standard event](doc:meta-ads/reference/events) or your own name. Must match the pixel's name for deduplication[^8] |
| `event_time` | Unix time in seconds, when it happened.[^8] No older than [[fact:meta-ads#capi_max_age]], or the whole request fails. Store purchases may be up to 62 days old[^6] |
| `action_source` | `website` here. See [the other values](doc:meta-ads/reference/events#action_source-values) |
| `event_source_url` | The page address. Meta says it should match your [verified domain](doc:meta-ads/setup/domain-verification)[^8] |
| `user_data` | At least one identifier, plus `client_user_agent`.[^9] Some combinations are [too weak to be accepted](doc:meta-ads/setup/match-quality#combinations-meta-rejects) |
| `event_id` | Optional to the API, but recommended for [deduplication](doc:meta-ads/setup/deduplication)[^8] |

`custom_data` carries `value`, `currency`, `contents` and the other [parameters](doc:meta-ads/reference/events#parameters).

## Batching, speed and retries

One request can carry [[fact:meta-ads#capi_batch_limit]], and there is no specific rate limit.[^6] Meta asks for events as they happen, ideally within an hour.[^6] After two hours, ads optimized for those events can perform much worse; after 24, attribution suffers too.[^1]

A valid request returns a 2xx code, an invalid one a 4xx with little detail. Meta suggests a timeout of 1,500 milliseconds and a retry after timeouts and other errors that are not your fault.[^11] Send from a queue, so a slow reply never holds up checkout.

If a batch has an invalid event, the request returns an error but valid events with an `event_id` are kept. Fix the bad one and send the whole batch again; nothing is counted twice.[^6]

## Test, then go live

1. Open [[fact:meta-ads#test_events_path]][^6] and copy the test code.
2. Add `"test_event_code": "TEST12345"` at the top level of the body, beside `data`.
3. Send an event and watch it arrive. Events sent with a test code are **not** discarded; they are used for targeting and measurement.[^6]
4. Remove the test code.

Events normally show in the dataset's **Overview** within 20 minutes. It counts what Meta received before removing duplicates, and the connection method shows whether each came from the browser or the server.[^10]

## What goes wrong

- **Wrong pixel ID.** Server events should go to the same dataset as the pixel.[^1]
- **IP and user agent of your server.** Send the visitor's, taken from the original request.[^9] Behind a proxy, read the forwarded header.
- **Unhashed contact details.** Email, phone, name and address must be [normalized and hashed](doc:meta-ads/setup/match-quality#the-fields). IP, user agent, `fbp` and `fbc` must not be.
- **Batch sent days later.** One event over the age limit rejects the whole batch.[^6]
