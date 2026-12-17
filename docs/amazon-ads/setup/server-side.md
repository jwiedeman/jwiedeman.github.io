---
title: Events API and server-side tagging
summary: Send conversions from your server with POST /adsApi/v1/create/events, which accepts up to 500 events per call, no older than 21 days, and creates conversion definitions automatically; or route the Ad Tag through a GTM server container.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
  - https://advertising.amazon.com/API/docs/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/overview
  - https://advertising.amazon.com/API/docs/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/01-send-first-event
  - https://advertising.amazon.com/API/docs/en-us/guides/conversions/01-overview
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/faq
order: 5
---

There are two server routes. The **Events API** sends conversions from your own systems. The **Amazon Advertising Tag - Server Side** template moves the browser tag into a GTM server container. Run either alongside the browser tag only with [deduplication](doc:amazon-ads/setup/deduplication).

The Events API replaced the Conversions API (CAPI v1). Amazon says to use the Events API for new work. Its docs describe it for DSP (now DVA), Sponsored Display and Sponsored TV advertisers.

## What you need

- API access: a Login with Amazon app, a client ID and secret, and a refresh token for a user with access to the advertiser. See Amazon's [onboarding guide](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview).
- The DSP advertiser ID (or global account ID) of the account. A Sponsored Ads profile ID does not work here.
- The data terms accepted for the account. Events sent before that return success and are never processed.

## Send events

`POST https://advertising-api.amazon.com/adsApi/v1/create/events` (use `advertising-api-eu` or `advertising-api-fe` for those regions).

| Header | Value |
|---|---|
| `Authorization` | `Bearer` and the access token |
| `Amazon-Ads-ClientId` | Your Login with Amazon client ID |
| `Amazon-Ads-AccountId` | The advertiser or global account ID |
| `Amazon-Ads-Manager-AccountId` | Instead of the above, when sending for a manager account |

The older `Amazon-Advertising-API-ClientId` and `-Scope` headers used elsewhere in the Ads API fail on this endpoint.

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
| Batch size | 1 to 500 events. Invalid events are dropped and the rest accepted |
| Age | `eventTime` up to [[fact:amazon-ads#events_api_max_age]] old |
| `eventSource` | `WEBSITE`, `IOS`, `ANDROID`, `FIRE_TV` or `OFFLINE` |
| Match keys | At least one. Normalize and SHA-256 hash email, phone, names and address. Send `MAID`, `MATCH_ID`, `AREF_TOKEN` and partner IDs such as `RAMP_ID` unhashed |
| Success | HTTP 207. Read `error[]` for each event; unknown fields are ignored silently |

## How definitions are created

The first event with a new combination of `name`, `conversionType`, `eventSource`, `eventIngestionMethod` and `dataSetName` creates a conversion definition. Change any of them, including the dataset name, and you get a new definition. Dataset names cannot be renamed. Without one, events go to a default dataset.

A new definition is not attached to any campaign. Until someone adds it to the campaign, every send succeeds and reports show zero. Events take up to about two hours to appear under **Conversions** in Events Manager.

## Pass the ad click

When an Amazon ad sends someone to your site, the landing URL carries an `aref` token. To use it from the server, store each token with the landing time in milliseconds and send them as one `AREF_TOKEN` value of `token.timestamp` pairs joined by `|`, up to 147 pairs. Tokens are case-sensitive. The browser tag captures them by itself; see [cookies and click IDs](doc:amazon-ads/reference/cookies).

## Server-side GTM

The server template needs no page code beyond your GTM web container. Two things differ from the browser tag:

- It needs personal data, such as hashed email, to attribute events, because it has no Amazon cookie.
- You must forward the `aref` parameter from the page URL to the server tag yourself.

The template's own [repository](https://github.com/amzn/ads-pao-amznjs-gtm-server-side-template) has the setup steps.

## Moving from CAPI v1

To keep existing definitions, send the same name, type, source and ingestion method with no dataset name. To start fresh, send a dataset name, attach the new definitions to running campaigns beside the old ones, and keep the old ones for at least 30 days so attribution windows close cleanly. Audiences built on old definitions have to be rebuilt.
