---
title: Conversions API
summary: 'Send web, app and offline events from a server to capi.spotify.com with a connection ID and a token from Ads Manager. Spotify''s own GTM template does not pass event_id by itself, so set it or purchases may count twice.'
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'go to Events → Connect Data Source → Conversions API'
      - 'You will be able to generate up to 3 CAPI tokens at a time.'
      - 'Your token will not expire and can be used indefinitely.'
      - 'https://capi.spotify.com/capi-direct/events/'
      - 'uses a long-lived token, which is different the auth token used by other Ads API endpoints'
      - 'At least one type of identifier must be passed. As a best practice, include both IP and device ID when possible.'
      - 'Trim + lowercase email/phone before SHA-256 hashing'
      - 'Use precise times for deduplication and correct attribution.'
      - 'Include event_id when you send the same event from browser pixel + server so Spotify can dedupe.'
      - 'Retry on transient 5xx with backoff; for 4xx inspect payload and auth'
      - 'If true, the event will not be used for retargeting, only for attribution.'
      - 'Allowed values:WEB, APP, OFFLINE'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createCapiAuthToken
    quotes:
      - 'Create a new long-lived JSON Web Token to authenticate CAPI requests'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createDataset
    quotes:
      - 'The name of the dataset.'
      - 'capi_integration'
  - url: https://zernio.com/spotify-ads
    quotes:
      - 'Business Admins can generate it'
      - 'Spotify can take up to 20 minutes to accept a new token'
      - 'Spotify has no test mode for the Conversions API'
  - url: https://github.com/spotify/conversion-api-tag-template/blob/main/template.tpl
    quotes:
      - '"displayName": "Spotify CAPI 3P Integration Tag"'
      - '''generate_lead'': ''Sign_Up'''
      - '"displayValue": "Email (hashing required)"'
      - '"displayValue": "Event ID"'
      - 'https://capi.spotify.com/capi-3p/events/'
      - 'mappedData.action_source = data.actionSource || ''WEB'';'
      - 'mappedData.event_source_url = eventData.page_location || eventData.page_referrer || getRequestHeader(''referer'');'
      - 'mappedData = addUserData(eventData, mappedData);'
      - 'not found in our predefined mapping'
  - url: https://github.com/stape-io/spotify-tag/blob/main/README.md
    quotes:
      - 'This tag supports event deduplication'
      - 'Emails and phone numbers are SHA256-hashed if needed.'
      - 'Only send events if marketing consent is given (if enabled).'
      - 'As of September 2026, the Spotify Conversions API is in'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/getDiagnosticsByDatasetId
    quotes:
      - 'Get diagnostics for a dataset.'
      - 'Allowed values: "PIXEL", "CAPI", "MOBILE_APP"'
  - url: https://docs.metarouter.io/docs/spotify-capi
    quotes:
      - 'A single invalid event causes Spotify to reject the entire batch, and the offending event is not identified in the response.'
      - 'The event_time value must fall within the last 30 days and cannot be in the future.'
      - 'An amount of zero is rejected'
      - 'The content_category field must be a valid Google Product Taxonomy value'
  - url: https://help.feature.fm/articles/47261775847181-How-to-Set-Up-the-Spotify-Pixel-and-Conversions-API
    quotes:
      - 'Creating both together creates a Dataset, allowing Spotify to deduplicate events automatically.'
order: 4
---

Use the Spotify Conversions API (CAPI) for purchases your server confirms, for app events and for offline sales. A tag vendor, Stape, still described it as beta in September 2026.[^6]

## Get credentials

1. In Ads Manager, open **[[fact:spotify-ads#events_path]] → Conversions API** and submit the form. You get a **connection ID**, a UUID.
2. On the same screen, choose **Generate Token**. The token does not expire. You can hold three at a time and must delete one to make a fourth.[^1]

A token that never expires is a password: keep it on the server, and use the spare slots to rotate it. An integration vendor, Zernio, reports that only business admins can generate tokens and that a new one can take 20 minutes to work.[^4]

The Ads API can do both steps.[^2] Its own access token is a different one and does not send events.[^1]

## Send events

The endpoint is `[[fact:spotify-ads#capi_endpoint]]`.[^1]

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
        "event_time": "2026-12-22T12:34:56.000Z",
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

Spotify's guide sets these rules:[^1]

- Send at least one identifier: IP address, device ID, or a SHA-256 hash of the email or phone number, trimmed and lowercased first. It recommends sending IP address and device ID together.
- Make `event_time` the exact time of the action. It is used for deduplication and attribution.
- Set `opt_out_targeting` to `true` to measure an event without using it for retargeting.
- Retry a 5xx error with increasing delays. For a 4xx error, check the payload and the token.

An integration vendor, MetaRouter, documents rejections that the guide leaves out:[^8]

- `event_time` must be within the last 30 days and not in the future, so older offline sales cannot be loaded.
- A purchase with an `amount` of zero is refused.
- `content_category` must be a value from Google's product taxonomy.
- One bad event fails the whole request, and the error does not say which. Send small batches.

The visitor's IP address has to come from their request. If your server fills in its own, every sale looks like the same household.

All fields are in the [events reference](doc:spotify-ads/reference/events#conversions-api-fields).

## Deduplication with the pixel

Send the same `event_id` from the pixel and the server for the same action, and Spotify counts it once.[^1] An order number works well. Put both connections in one dataset, which can hold a pixel and a Conversions API integration.[^3] Feature.fm, which connects to both, says the shared dataset is what lets Spotify match them.[^9] Page views are the exception: the pixel [drops `event_id` on `view`](doc:spotify-ads/reference/events#pixel-parameters). Spotify's developer guide does not say how long it remembers an ID.

## Server-side Google Tag Manager

Spotify publishes a server container template, **Spotify CAPI 3P Integration Tag**. Its code has gaps you need to fill by hand:[^5]

| What it does | What to do |
|---|---|
| Never copies `event_id` from the incoming event | Add **Event ID** under **Server Parameters**, or Spotify cannot match the sale to the pixel's copy and may count both |
| With "Inherit from client", turns GA4's `generate_lead` into a sign-up, not a lead | Use a separate tag set to the standard **Lead** event |
| Sends nothing for event names it does not know, such as custom GA4 events | Set the event name in the tag |
| Expects email and phone already hashed | Hash them before the tag |

It also has no consent check, and the pixel's [consent call](doc:spotify-ads/setup/consent) does not reach your server, so block the tag yourself for visitors who refused. Stape's separate template hashes for you, supports deduplication and has an optional consent check.[^6]

## Test it

Zernio reports that Spotify has no test mode for CAPI,[^4] and we found none in the developer guide. Send a few real events first. The Ads API's dataset diagnostics count what arrived, with the pixel and CAPI listed separately.[^7]
