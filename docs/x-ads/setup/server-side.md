---
title: Conversion API
summary: Send web conversions from your server, through X's Google Tag Manager server tag with a pixel token or through your own code with Ads API access. OAuth 1.0a, which X's guide still describes, stops working on March 31, 2027.
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "The primary requirement of Conversion API is having a Developer Account and Ads API Access."
      - "there is no way to transfer those credentials"
      - "Any user tokens used with the Conversion API must be for users with AD_MANAGER or ACCOUNT_ADMIN access level"
      - "We currently need at least one identifier to be passed such as Click ID (twclid), email address, or phone number."
      - "The information must be hashed using SHA256, without salt."
      - "The phone number should be passed in using E164 Standard"
      - "The response code should be checked for success (HTTP 200 OK)."
      - '"conversions_processed":1'
      - "The rate limit will be 60,000 events per account, per 15 minute interval."
      - "Any necessary logic to filter out conversion events of users that have exercised relevant privacy choices"
      - '"conversion_time":"2022-02-18T01:14:00.603Z"'
      - "Passing more identifiers will yield a higher conversion matching rate."
      - '"event_id":"ol288"'
      - "Remove leading and trailing spaces"
  - url: https://docs.x.com/x-ads-api/measurement/gtm-server-side
    quotes:
      - "It can be added only to a Server container."
      - "Does this require Ads API access or OAuth?"
      - "Not for this GTM template. The tag sends X-Pixel-Token with the Events Manager access token."
      - "In Events Manager, open Install Pixel."
      - "Select Manual as the installation method, then continue."
      - "Select Generate access token and copy the token."
      - "OAuth credentials are only required for custom Conversion API integrations."
      - "If you leave the X tag’s Event ID empty, the template sends event_name as gtm_ plus the incoming name"
      - "IP address or user agent alone is not enough."
      - "Plain values are trimmed, lowercased, and hashed"
      - "Using the same Event ID on both the Pixel and the Conversion API is required for deduplication."
      - "The same Conversion ID for that occurrence (order ID, UUID, or the GA4 event_id)"
      - "https://ads-api.x.com/12/measurement/conversions/{pixel_id}"
      - "The tag hashes but does not reformat numbers."
      - "Community templates with similar names"
      - "Create a separate X tag for each Events Manager Event ID."
  - url: https://docs.x.com/x-ads-api/fundamentals/making-authenticated-requests
    quotes:
      - "OAuth 1.0a is disabled for newly created apps and is scheduled to be retired on March 31, 2027."
      - "Newly created apps must authenticate Ads API requests with OAuth 2.0 (Authorization: Bearer <access_token>) using the ads.read and ads.write scopes."
  - url: https://docs.x.com/fundamentals/authentication/oauth-2-0/oauth-1-0a-token-exchange
    quotes:
      - "After that date, requests signed with OAuth 1.0a stop working."
      - "The Ads API, including ads-api.x.com, accepts these OAuth 2.0 user tokens."
      - "Access tokens expire after 2 hours"
      - "refresh tokens are single-use"
      - "The exchange needs a working OAuth 1.0a token"
  - url: https://docs.x.com/x-ads-api/introduction
    quotes:
      - "Allow up to 3 business days for review."
  - url: https://docs.x.com/x-ads-api/getting-started/step-by-step-guide
    quotes:
      - "Access to Mobile and Web Conversion endpoints with read & write access."
      - "After your app is approved for Ads API access, you will need to regenerate any user access tokens"
  - url: https://github.com/twitter/x-ads-conversion-api-gtm-template/blob/main/template.tpl
    quotes:
      - "if (twpid) identifier.twpid = twpid;"
      - "conversion.price_currency = makeString(eventData.currency).toUpperCase();"
      - "conversion_timestamp: getTimestampMillis(),"
      - "'X-Pixel-Token': accessToken,"
      - "event_id: 'tw-xxxxx-abc123',"
order: 3
---

There are two routes, and they differ mostly in paperwork.

| | X's Google Tag Manager server tag | Your own code |
|---|---|---|
| Needs | A server container and a pixel token[^2] | A developer account and Ads API access[^1] |
| Signs in with | A token made in Events Manager, sent as `X-Pixel-Token`[^2] | OAuth |
| Choose it when | Your events already reach a tagging server | Conversions happen in a CRM or back office |

## Use the Google Tag Manager tag

1. In [[fact:x-ads#events_manager_path]], open **Install Pixel**, choose **Manual**, then **Conversion API**, then **Generate access token**.[^2]
2. In the server container, add the gallery template **X Ads Conversion API (Official)**. Templates with similar names come from other authors.[^2]
3. Enter the pixel ID, the token and the event ID from Events Manager. Make one tag per event.[^2]

If you leave the event ID empty, the tag sends the incoming name with `gtm_` in front, such as `gtm_purchase`.[^2] That does not match your pixel event, so the two cannot be deduplicated.

## Call the API yourself

1. Create an X developer account under the company's handle. Credentials cannot be moved to another handle later.[^1]
2. Request Ads API access. The **Conversion Only** level is enough.[^6] X says to allow up to 3 business days.[^5]
3. Get a user token for a handle that is **Account administrator** or **Ad manager** on the ads account.[^1] Tokens issued before the approval must be regenerated.[^6]

### OAuth 1.0a ends on March 31, 2027

X's Conversion API guide still shows requests signed with OAuth 1.0a. New apps cannot use it, and for existing apps it is scheduled to end on March 31, 2027.[^3] After that, signed requests stop working. The Ads API accepts OAuth 2.0 user tokens in an `Authorization: Bearer` header,[^4] with the scopes `ads.read` and `ads.write`.[^3]

The change is more than a new header. OAuth 2.0 access tokens last 2 hours and each refresh token works once, so your server needs a refresh job.[^4] Exchange old tokens before the deadline: the exchange needs an OAuth 1.0a token that still works.[^4]

## The request

The body follows X's example,[^1] with `price_currency` taken from X's own tag[^7] and the OAuth 2.0 header in place of the old signature. We did not run it. X's example shows a short event ID, `ol288`,[^1] while the tests for its tag use the full `tw-` form;[^7] copy the ID as Events Manager shows it.

```http
POST https://ads-api.x.com/12/measurement/conversions/PIXEL_ID
Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json

{
  "conversions": [{
    "conversion_time": "2026-12-16T01:14:00.603Z",
    "event_id": "tw-abc12-def34",
    "identifiers": [
      { "twclid": "CLICK_ID_FROM_LANDING_URL" },
      { "hashed_email": "SHA256_OF_EMAIL" }
    ],
    "value": "25.00",
    "price_currency": "USD",
    "number_items": 2,
    "conversion_id": "ORDER-10001",
    "contents": [{ "content_id": "SKU-123", "content_price": 12.5, "num_items": 2 }]
  }]
}
```

Check for HTTP 200 and retry on errors. A good response reports `conversions_processed`.[^1] The limit is [[fact:x-ads#capi_rate_limit]].[^1]

## Identifiers

| Identifier | Send it as |
|---|---|
| `twclid` | Plain, exactly as it arrived in the [landing URL](doc:x-ads/use/attribution#the-click-id) |
| `hashed_email` | Trimmed, then SHA-256 without salt |
| `hashed_phone_number` | E.164 format, then SHA-256 without salt |
| `ip_address`, `user_agent` | Plain, and only next to one of the above |

Send at least one of the first three; more identifiers raise the match rate.[^1] An IP address or user agent alone is not enough.[^2]

X's guide says only to trim the email, while its tag also lowercases it.[^2] Do both, on the server and in the [pixel call](doc:x-ads/setup/track-events#normalize-email-and-phone-first), so that the hashes agree. X's tag also passes the pixel's `_twpid` cookie as `twpid`,[^7] which X's API guide does not mention.

## Deduplication

When the pixel and your server report the same conversion, both must send the same **event ID** and the same **conversion ID**.[^2] The conversion ID belongs to one occurrence, such as an order number. Reuse the existing pixel event: a second event made for the API has a different event ID.

## Consent

X's guide leaves consent to you: your server must filter out people who opted out of tracking or of the sale of their data.[^1]
