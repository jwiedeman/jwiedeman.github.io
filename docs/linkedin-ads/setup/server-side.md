---
title: Conversions API
summary: Stream conversions from your server or CRM to LinkedIn's conversionEvents endpoint, matched by hashed email, li_fat_id or other IDs, and deduplicated against the Insight Tag with a shared event ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
  - https://www.linkedin.com/help/lms/answer/a426359
order: 3
---

The Conversions API (CAPI) sends conversions from your systems instead of the browser. For B2B advertisers it is how a lead that became qualified or a deal that closed weeks later gets back to LinkedIn. Partners such as CRMs and server-side tag managers offer it without code; this page covers a direct integration.

## Before you send

1. **Get access.** You need a LinkedIn developer app with the `rw_conversions` and `r_ads` scopes, authorized by someone who is billing admin, account manager, campaign manager or creative manager on the ad account.
2. **Create a conversion rule** with `conversionMethod: CONVERSIONS_API`, either in Campaign Manager or with `POST https://api.linkedin.com/rest/conversions`.
3. **Associate ad sets** with the rule. Only associated ad sets can be credited.

Every request needs `Authorization: Bearer ...`, `LinkedIn-Version: YYYYMM` and `X-Restli-Protocol-Version: 2.0.0`. Versions are retired on a schedule; 202601, for example, sunsets January 15, 2027.

## Send an event

This mirrors LinkedIn's documented sample; we did not run it.

```http
POST https://api.linkedin.com/rest/conversionEvents
Authorization: Bearer YOUR_ACCESS_TOKEN
LinkedIn-Version: 202611
X-Restli-Protocol-Version: 2.0.0
Content-Type: application/json

{
  "conversion": "urn:lla:llaPartnerConversion:123456",
  "conversionHappenedAt": 1765843200000,
  "conversionValue": { "currencyCode": "USD", "amount": "50.0" },
  "user": {
    "userIds": [
      { "idType": "SHA256_EMAIL", "idValue": "<sha256 of trimmed lowercase email>" },
      { "idType": "LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID", "idValue": "<li_fat_id>" }
    ],
    "userInfo": { "firstName": "Jane", "lastName": "Doe", "companyName": "Example Inc", "countryCode": "US" }
  },
  "eventId": "ORDER-10001"
}
```

| Field | Rule |
|---|---|
| `conversionHappenedAt` | Milliseconds since 1970, within the last [[fact:linkedin-ads#capi_max_age]] |
| `userIds` | Required, even as `[]`. Accepts `SHA256_EMAIL`, `LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID`, `ACXIOM_ID`, `PLAINTEXT_IP_ADDRESS`, `GOOGLE_AID`, and from 202611 `SHA256_PHONE` |
| Identity | At least one ID above, or first and last name, or `externalIds`, or a Lead Gen Form `lead` URN |
| `SHA256_PHONE` | E.164 digits without the `+`, then SHA-256, hex |
| `eventId` | Same value the Insight Tag sent, if both send this conversion |

Send several identifiers when you have them. Only matched events count for attribution and optimization. To get `li_fat_id`, read it from the landing URL or from the `li_fat_id` cookie, and keep it with the lead in a hidden form field.

## Batches and limits

Set `X-RestLi-Method: BATCH_CREATE` and wrap events in `elements` to send up to 5,000 per request. A token may make 600 requests a minute and 500,000 a day. One bad record in a batch fails the whole batch.

## Deduplication

To send the same conversion from browser and server, create **two rules**, one for each source, and send the same `eventId` from both. LinkedIn then counts the Insight Tag copy and drops the server copy. In reports, the Insight Tag rule should show the higher count; if both are similar, deduplication is not working. On the browser side, pass `event_id` in `lintrk('track', ...)` or set `window._linkedin_event_id` before the base code, as shown on [track conversions](doc:linkedin-ads/setup/track-events#event-specific-code).

## Longer windows

CAPI and CSV conversions of the types Purchase, Add to cart, Submit application, Lead and the qualified-lead types may use 180- or 365-day click windows, which suits long sales cycles.
