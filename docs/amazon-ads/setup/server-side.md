---
title: Events API and server-side tagging
summary: Send conversions from your server with POST /adsApi/v1/create/events, which accepts up to 500 events per call, no older than 21 days, and creates conversion definitions automatically; or route the Ad Tag through a GTM server container.
status: proven
checked: 2026-12-30
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/events-api.md
    quotes:
      - "Import events with POST /adsApi/v1/create/events"
      - "The identifier of the advertiser account: your DSP Advertiser ID or your global account ID."
      - "The identifier of the Manager Account."
      - "Each request can contain 1-500 events"
      - "If any event you send in a batch is invalid, we still accept the valid events in the batch."
      - "Greater than 21 days latent data will not be processed."
      - "Send MAID, RAMP_ID, MATCH_ID, REAL_ID, MERKLE_ID, KANTAR_ID, and AREF_TOKEN without SHA-256 hashing."
      - "A single conversion is created for events with the same Event name, Conversion Type, Event Source, Event Ingestion Method and Dataset name."
      - "Once a dataset name is set, it cannot be changed."
      - "Include another supported identity match key if the event must also appear in Ads Data Manager."
      - "A token is ignored for attribution if its timestamp is after eventTime or more than 30 days before it."
      - "The item can contain one to 147 pipe-separated pairs. Tokens are case-sensitive and alphanumeric."
      - "It is important that you do not add a dataset name to the Event Description object."
      - "you will need to maintain the old conversion definition in your account for at least 30 days"
      - "you will need to create new audiences with the updated conversion definitions"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/overview.md
    quotes:
      - "A Sponsored Ads account is not supported as of September 2026."
      - "Events sent before acceptance are not processed, even though the API returns a success response."
      - "The API user needs Event Manager = Edit"
      - "The first three come from the advertiser's Login with Amazon (LwA) application."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/01-send-first-event.md
    quotes:
      - "HTTP 207 is the normal success path"
      - "a misspelled field name returns 207 with an empty error[], exactly like a correct one"
      - "work on most other Amazon Ads endpoints and fail here"
      - "It is a Sponsored Ads identifier and fails here."
      - "The same advertiser account has a different DSP Advertiser ID per region"
      - "Auto-creating a definition does not attach it to a campaign. An unattached definition reports zero conversions while every send succeeds."
      - "Events Manager → Conversions, within up to ~2 hours"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/08-api-reference.md
    quotes:
      - "ANDROID, FIRE_TV, IOS, OFFLINE, WEBSITE"
      - "The provided field is not allowed for non-purchase events"
      - "CHF, HKD, KRW, ZAR and others are absent."
      - "SHA-256, lowercase hex, UTF-8, no salt and no pepper"
      - "Each type at most once per event"
      - "the DSP Advertiser ID"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/release-notes/index.md
    quotes:
      - "Events API now generally available October 15, 2026"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "CAPI v1 is being replaced by the Events API."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/llms.txt
    quotes:
      - "EU: https://advertising-api-eu.amazon.com"
      - "FE: https://advertising-api-fe.amazon.com"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "routes events through a GTM Server Container before forwarding to Amazon"
      - "Server-Side implementation requires personal identifiable information (PII) for event attribution."
  - url: https://raw.githubusercontent.com/amzn/ads-pao-amznjs-gtm-server-side-template/main/template.tpl
    quotes:
      - "Captures the measurement token from the landing URL of this event and nothing more."
      - "const url = parseUrl(getEventData('page_location') || '');"
      - "writing amznAref needs a set_cookies permission the template"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/account-management/authorization/refresh-tokens.md
    quotes:
      - "refresh tokens issued on or after July 30, 2026 expire 365 days from the date of advertiser consent"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "you must forward the aref parameter from the client-side URL to the server-side tag"
order: 5
---

There are two server routes. The **Events API** sends conversions from your own systems. The **Amazon Advertising Tag - Server Side** template passes events through a GTM server container.[^8] If either sends the same events as the browser tag, set up [deduplication](doc:amazon-ads/setup/deduplication) first.

The Events API left beta in October 2026[^5] and is replacing the Conversions API (CAPI v1).[^6]

## What you need

- **A display, video and audio (DSP) advertiser account.** An account with only sponsored ads signs in and is then refused.[^2]
- **The advertiser's own acceptance of the Events API terms.** Events sent before that return success and are never processed.[^2]
- **Event Manager set to Edit** for the user who connects the API.[^2] See [roles](doc:amazon-ads/admin/roles).
- **A Login with Amazon app**: client ID, secret and refresh token.[^2] Tokens issued since 30 July 2026 expire 365 days after consent, so put the renewal in a calendar.[^10]

## Send events

`POST https://advertising-api.amazon.com/adsApi/v1/create/events`,[^1] or the `advertising-api-eu` and `advertising-api-fe` hosts for the other regions.[^7]

| Header | Value |
|---|---|
| `Authorization` | `Bearer` and the access token |
| `Amazon-Ads-ClientId` | Your Login with Amazon client ID |
| `Amazon-Ads-AccountId` | The DSP advertiser ID, or the global account ID.[^1] Amazon's quick reference names only the DSP ID,[^4] so start with that |
| `Amazon-Ads-Manager-AccountId` | Used for a manager account[^1] |
| `Content-Type` | `application/json`[^4] |

Two mistakes are easy to make. The `Amazon-Advertising-API-ClientId` and `-Scope` headers that work elsewhere in the Ads API fail here, and so does a sponsored ads profile ID.[^3] An advertiser also has a different DSP ID in each region, and choosing the wrong one gives no error.[^3]

```json
{
  "events": [{
    "eventDescription": {
      "name": "Purchase",
      "conversionType": "OFF_AMAZON_PURCHASES",
      "eventSource": "WEBSITE",
      "eventIngestionMethod": "SERVER_TO_SERVER",
      "dataSetName": "web_orders"
    },
    "countryCode": "US",
    "eventTime": "2026-12-16T15:30:00Z",
    "eventId": "ORDER-12345",
    "value": 99.99,
    "currencyCode": "USD",
    "unitsSold": 1,
    "matchKeys": [
      { "type": "EMAIL", "values": ["<sha256 of the normalized email>"] }
    ]
  }]
}
```

Not run against the API. Placeholders are in angle brackets.

| Rule | Detail |
|---|---|
| Batch size | 1 to 500 events. Invalid ones are dropped and the rest accepted[^1] |
| Age | Up to [[fact:amazon-ads#events_api_max_age]][^1] |
| `eventSource` | `WEBSITE`, `IOS`, `ANDROID`, `FIRE_TV` or `OFFLINE`[^4] |
| Hashed match keys | Email, phone, names and address: normalized, then SHA-256 in lowercase hex with no salt[^4] |
| Match keys sent as they are | `MAID`, `MATCH_ID`, `AREF_TOKEN` and partner IDs such as `RAMP_ID`[^1] |
| Repeats | Each match key type at most once per event[^4] |
| Currency | 18 codes. CHF, HKD, KRW and ZAR are not among them[^4] |
| Leads, sign-ups and other types | `currencyCode` and `unitsSold` make the event fail[^4] |

For UK and EEA events add a [consent object](doc:amazon-ads/setup/consent#from-the-server).

## Read the response

Success is HTTP 207, with a result for each event in `success[]` or `error[]`.[^3] It means accepted, not processed. Unknown fields are ignored without a word, so a misspelled field name also returns success. The response repeats each event as Amazon understood it, and that echo is the only proof a field was read.[^3]

## How definitions are created

You do not create conversion definitions first. Each new combination of name, conversion type, source, ingestion method and dataset name makes one.[^1] Keep all five constant in code. A date or environment in the name, or a dataset name added later, starts a second definition and splits your reports. Dataset names cannot be changed.[^1]

A new definition is attached to no campaign. Until someone adds it to one, every send succeeds and reports show zero.[^3] It should appear under **Events Manager → Conversions** within about two hours.[^3]

## Pass the ad click

When an Amazon ad sends someone to your site, the landing address carries an [`aref` token](doc:amazon-ads/reference/cookies). To use it from the server, save each token with the landing time in milliseconds and send them as one `AREF_TOKEN` value: `token.timestamp` pairs joined by `|`, at most 147.[^1]

- Tokens are case-sensitive. Do not lowercase URLs before you store them.[^1]
- A token more than 30 days older than the event is ignored.[^1]
- A token can be the only match key, but then the event is missing from Ads data manager. Send an email or another key as well if you check your data there.[^1]

## Server-side GTM

The server template needs personal data, such as a hashed email, to attribute events.[^8]

You have to forward `aref` from the browser to the server tag.[^11] The template reads it from the `page_location` of the event it is handling and stores nothing.[^9] So the landing page view carries the token, and a purchase three pages later does not, unless you keep the landing address yourself and send it with the later event. That is our reading of version 1.6 on GitHub, not a test. Make sure your tagging does not strip the query string from `page_location`.

## Moving from CAPI v1

To keep existing definitions, send the same name, type, source and ingestion method, and no dataset name.[^1]

To start fresh, send a dataset name, attach the new definitions to running campaigns beside the old ones, and keep the old ones for at least 30 days so late conversions are still credited. Audiences built on the old definitions have to be rebuilt.[^1]
