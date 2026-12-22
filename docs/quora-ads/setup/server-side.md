---
title: Conversion API
summary: Send conversions from your server to Quora with a bearer token, your ad account ID and the qclid click ID, using the same event_id as the pixel so each conversion counts once.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "In the Conversion API tab of Ads Manager, select Generate Token. Each token maps to one ad account and can serve multiple campaigns"
      - "Quora appends a qclid parameter to your landing page URL"
      - "conversions can't be attributed without it"
      - "Events sharing an event_id are counted once"
      - "Quora strongly recommends running both"
      - "Get the pixel installed and verified first"
  - url: https://doc.commandersact.com/features/destinations/destinations-catalog/quora-ads-conversion-api
    quotes:
      - 'includes the "qclid" parameter if a conversion API access token has been generated for the ad account'
      - "If a user has clicked on more than one ad, the most recent click id should be passed back"
  - url: https://github.com/quora/quora-capi-tag/blob/main/README.md
    quotes:
      - "An official [Quora](https://www.quora.com) server-side Google Tag Manager (sGTM)"
      - "first-party `quora_qclid` cookie on your domain (90 days)"
      - "Conversions sent without a qclid are accepted by the API but cannot be attributed to an ad click"
      - "`user` data is not mapped in this version"
      - "the `quora_qclid` cookie, then the `qclid` URL parameter"
  - url: https://github.com/quora/quora-capi-tag/blob/main/template.tpl
    quotes:
      - "const CONVERSION_URL = 'https://api.quora.com/ads/v0/conversion'"
      - "conversion.timestamp = timestampMillis * 1000; // microseconds"
      - "device.referer = eventData.page_referrer"
      - "user is a required object in the CAPI payload"
      - "if (statusCode >= 200 && statusCode < 400) { data.gtmOnSuccess();"
      - "return eventData.qclid"
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/utils.ts
    quotes:
      - "endpoint returns HTTP 200 even when the event is rejected, surfacing the failure in the body"
      - "if (data.events_errored || errored)"
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/constants.ts
    quotes:
      - "Body shape: { account_id, data: [ { user, device, conversion }, ... ] }"
      - "Accepts up to 1,000 events per request"
      - "`${BASE_URL}/ads/v0/conversions`"
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/quora-actions.md
    quotes:
      - "This destination is maintained by Quora"
      - "shown in the Ads Manager URL as `id=<account_id>`"
      - "in your account currency"
      - "Sent to Quora as plaintext (not hashed)"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "If omitted, the cookie is returned only to the host that sent it"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'document.cookie=g+"="+t+"; max-age="+w+"; path=/; SameSite=Lax; Secure"'
  - url: https://github.com/stape-io/quora-tag/blob/main/template.js
    quotes:
      - "if (eventData.value) mappedData.value = makeNumber(eventData.value)"
      - "mappedData.device.client_user_agent = eventData.user_agent"
      - "mappedData.device.referrer = eventData.page_referrer"
      - "if (checkRequiredParams(postBody)) { return data.gtmOnFailure(); }"
      - "'conversion.event_id', 'conversion.click_id'"
  - url: https://zernio.com/quora-ads
    quotes:
      - "Quora has no test mode for the Conversion API"
  - url: https://github.com/stape-io/quora-tag/blob/main/template.tpl
    quotes:
      - '"displayName": "Device Event Data Override"'
      - '"value": "user_agent", "displayValue": "User Agent"'
      - '"value": "value", "displayValue": "Value"'
      - '"value": "referrer", "displayValue": "Referrer"'
order: 3
---

The Conversion API (CAPI) sends conversions from your server. Quora recommends running it beside the pixel, and getting the pixel working first.[^1]

## Before you send

1. In Ads Manager, open the **Conversion API** tab and click **Generate Token**. A token covers one ad account and any number of its campaigns.[^1]
2. Copy your ad account ID, the number after `id=` in the Ads Manager address.[^7]
3. Capture the click ID. Quora adds `qclid` to landing page URLs,[^1] but only once a token exists for the account.[^2] Store it with the lead or order, and if someone clicks more than one ad, keep the latest.[^2]

Without a `qclid`, the API accepts the conversion but cannot credit it to an ad click.[^3] A clean response is therefore not proof that attribution works.

## Send an event

Quora's [schema page](https://www.quora.com/ads/conversion_api_doc) is the final word on fields, but we could not read it for this page. The request below follows the source of Quora's own Google Tag Manager tag[^4] and of the Segment integration, which Quora maintains.[^7] We did not run it.

```http
POST https://api.quora.com/ads/v0/conversion
Authorization: Bearer YOUR_CAPI_TOKEN
Content-Type: application/json

{
  "account_id": 1234567,
  "conversion": {
    "event_name": "Purchase",
    "timestamp": 1797379200000000,
    "click_id": "<qclid from the landing URL>",
    "value": 25.00,
    "event_id": "ORDER-10001"
  },
  "user": { "email": "person@example.com", "ip": "203.0.113.7", "country": "US" },
  "device": { "user_agent": "<visitor's browser user agent>", "referer": "https://www.example.com/" }
}
```

- `event_name` is one of the [event labels](doc:quora-ads/reference/events).
- `timestamp` is in **microseconds**: multiply JavaScript's milliseconds by 1,000. Quora's tag treats `user` as required and sends it even when empty. `referer` is spelled with one r.[^4]
- `value` is in your ad account's currency, and the integration has no currency field. User fields go as plain text, not hashed.[^7]
- For batches, post `{ "account_id": ..., "data": [ ... ] }` to `/ads/v0/conversions`, with up to 1,000 events.[^6]

**Read the response body.** According to the Segment integration's source, the API answers HTTP 200 even when it rejects an event, and puts the failure in the body. Check `events_errored`, and `status` and `error_message` in `events`.[^5]

There is no test mode, according to Zernio, a vendor that connects to the API.[^11] Test with a real event and expect it in your reports.

## Deduplication

Send the same `event_id` from the pixel's [track call](doc:quora-ads/setup/track-events#pixel-and-server-together) and from the API. Quora then counts the two as one.[^1]

## Server-side Google Tag Manager

Quora publishes its own tag, **Quora Conversions API**. It finds the click ID in the pixel's `quora_qclid` cookie, then in the page URL, then in the event data.[^3] Three things to know:

- **The cookie may never reach your tagging server.** The pixel sets it without a domain,[^9] so browsers return it only to the exact host that set it.[^8] A cookie from `www.example.com` is not sent to `sgtm.example.com`. If your server container has its own subdomain, read `quora_qclid` in the web container and send it along as an event parameter named `qclid`, which the tag uses as its last resort.[^4]
- **It sends no user data.** Email and phone are not mapped in the current version.[^3]
- **Success can be false.** It looks only at the HTTP status,[^4] so an event rejected in the response body still shows as a success in preview.

Stape's community tag does send user data, but it sends nothing at all when the event ID or click ID is missing. Its source also puts the automatic value outside the `conversion` object and names the browser fields `client_user_agent` and `referrer`,[^10] which matches neither Quora's tag nor the Segment integration. If you use it, set **Value** and **User Agent** in the tag's override tables, which use the expected names; the referrer has no such fix.[^12] Then check that values arrive in Ads Manager.
