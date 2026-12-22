---
title: Conversions API
summary: Send conversions from your server or CRM to LinkedIn's conversionEvents endpoint with a token from Campaign Manager, matched by hashed email, li_fat_id or other IDs, and deduplicated against the Insight Tag by a shared event ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
    quotes:
      - "POST https://api.linkedin.com/rest/conversionEvents"
      - "Only the campaigns associated with the conversion rule are eligible for attributing tracked conversions for reporting."
      - "If you omit autoAssociationType, no campaigns are associated automatically."
      - "Linkedin-Version: {yyyymm} must be passed as a request header in all your API requests"
      - "X-Restli-Protocol-Version: 2.0.0 must be passed as a request header in all your API requests."
      - "set conversionMethod to CONVERSIONS_API for streaming conversion events through API"
      - "include userIds as an empty list ([])"
      - "Please make sure conversion timestamp in milliseconds is from the past 90 days."
      - "only matched events can be used for attribution and optimization"
      - "include the X-RestLi-Method header set to BATCH_CREATE. You can send up to 5,000 conversion events in a single batch request."
      - "all records fail and you'll need to resubmit the entire payload"
      - "Send a maximum of 600 requests per minute from your member access token and a maximum of 500,000 requests per day"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-overview
    quotes:
      - "They don't need to create a developer application or apply for the Conversions API through the developer portal. The generated access tokens don't expire."
      - "Campaign Manager doesn't store previously generated access tokens"
      - "Available to qualified developers vetted for Conversions API with Standard tier access."
  - url: https://www.linkedin.com/help/lms/answer/a1711116
    quotes:
      - "In the Sources section, click Direct API."
      - "Click the Generate access token button and follow the on-screen instructions."
      - "Click the Create conversion button and select Conversions API."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema
    quotes:
      - "must have a valid user access role (other than VIEWER role) on the ad account where the conversion rule is created"
      - "It must be converted to lower case, without any whitespaces and then hashed in SHA256 format."
      - "Currently, only IPv4 addresses are supported. The result should be a HEX-encoded string of exactly 64 characters."
      - "User identifier for matching with LiveRamp identity graph."
      - "User identifier for matching with Android devices."
      - "Before hashing, normalize the phone number to E.164 format (country calling code plus national number), then remove the leading +"
      - "it must contain either firstName and lastName or hashedFirstName and hashedLastName"
      - "Advertisers must send the externalId together with regular standard identifiers (for example, userIds or userInfo) in order for it to be matched."
      - "This field is optional and is used for deduplication."
      - "Before hashing, normalize the value to lowercase with no spaces or punctuation, and encode special characters as UTF-8."
      - "Once matched, LinkedIn preserves the External ID to LinkedIn Member mapping for one year"
      - "during which conversions are attributed to a LinkedIn ad after a member clicks on it (post-click conversion). Default is 30."
      - "during which conversions are attributed to a LinkedIn ad after a member views it (view-through conversion). Default is 7."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "not required to actually install Insight Tag code on advertiser's website"
      - "pass it as a hidden field during form submission for conversion"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
    quotes:
      - "you must create a conversion rule for each data source (browser and server)"
      - "from the same account with the same eventId, we discard the Conversions API event and count only the Insight Tag event in campaign reporting"
      - "Typically, the Insight Tag event will have a higher count if deduplication is working correctly."
  - url: https://www.linkedin.com/help/lms/answer/a1718034
    quotes:
      - "eligible advertisers can create and host one Stape server-side Google Tag Manager container per eligible LinkedIn ad account at no additional cost when the container is created through the Stape setup flow embedded in LinkedIn Campaign Manager"
  - url: https://www.linkedin.com/help/lms/answer/a1657171
    quotes:
      - "Partner integrations are typically a one-time set up"
      - "Set up HubSpot integration to send conversion data to Campaign Manager"
      - "Set up and create conversions using Zapier"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/migrations
    quotes:
      - "version 202611 (November 2026) to migrate to the latest versions. November 16, 2027"
  - url: https://www.linkedin.com/help/lms/answer/a489395
    quotes:
      - "you'll also need to reauthenticate your token if the LinkedIn member who authenticated the integration leaves your organization"
      - "Number of deduplicated events"
      - "Match rate percentage"
  - url: https://www.linkedin.com/help/lms/answer/a5938392
    quotes:
      - "when you don't install the Insight Tag on your website, Insight Tag conversion tracking and view-through conversions aren't available"
      - "You don't have to install the Insight Tag to use enhanced conversion tracking, but you must create it in Campaign Manager."
      - "In the table, review the Match quality column."
  - url: https://www.linkedin.com/help/lms/answer/a528686
    quotes:
      - "Insight Tag and Conversions API and CSV conversions are not deduplicated for attribution."
  - url: https://www.linkedin.com/help/lms/answer/a5967630
    quotes:
      - "we discard the Conversions API event and only count the Insight Tag event in campaign reporting"
order: 3
recheck: 2027-11-16
---

The Conversions API (CAPI) sends conversions from your systems instead of the browser. For B2B advertisers it is how a lead that became qualified, or a deal that closed weeks later, gets back to LinkedIn.

You may not need to write code. LinkedIn has partner integrations for HubSpot, Zapier, Google Tag Manager and others, chosen while you create the conversion.[^8] For Google Tag Manager it offers eligible advertisers one server container per ad account, hosted by Stape, at no extra cost if you create it from Campaign Manager.[^7] The rest of this page is about a direct integration.

## Before you send

1. **Get a token.** Open **Measure → Signals manager → Direct API** and click **Generate access token**.[^3] You do not need a developer app, and the token does not expire. Save it at once, because Campaign Manager will not show it again.[^2] The person who creates it needs a role above Viewer on the ad account.[^4] When that person leaves the company, the token must be [authenticated again](doc:linkedin-ads/admin/remove-users).[^10]
2. **Create a rule.** Click **Create conversion → Conversions API** on the Conversion tracking page,[^3] or call `POST https://api.linkedin.com/rest/conversions` with `conversionMethod: CONVERSIONS_API`.
3. **Attach ad sets to the rule.** Only attached ad sets can be credited, and a rule made through the API has none unless you ask for it with `autoAssociationType`.[^1]

A rule made through the API also has different default windows: 30 days for clicks and 7 for views,[^4] not [Campaign Manager's defaults](doc:linkedin-ads/use/attribution#windows). Set both yourself.

Tools built for other companies follow another route: a developer app that LinkedIn has vetted.[^2]

## Send an event

This follows LinkedIn's documented sample.[^1] We did not run it.

```http
POST https://api.linkedin.com/rest/conversionEvents
Authorization: Bearer YOUR_ACCESS_TOKEN
LinkedIn-Version: 202611
X-Restli-Protocol-Version: 2.0.0
Content-Type: application/json

{
  "conversion": "urn:lla:llaPartnerConversion:123456",
  "conversionHappenedAt": 1797897600000,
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

Both `LinkedIn-Version` and `X-Restli-Protocol-Version` are required on every call.[^1] Version 202611 shuts down on November 16, 2027,[^9] so put the version in a setting and plan to raise it every year.

`conversionHappenedAt` is in milliseconds and must fall within the last [[fact:linkedin-ads#capi_max_age]].[^1]

## Identify the person

Only events matched to a member count for attribution and optimization, so send every identifier you have.[^1]

| Identifier | Rule[^4] |
|---|---|
| `SHA256_EMAIL` | Lowercase, no spaces, then SHA-256 in hex |
| `LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID` | The `li_fat_id` value |
| `SHA256_PHONE` | From version 202611. Country code and number, digits only, no `+`, then SHA-256 in hex |
| `PLAINTEXT_IP_ADDRESS`, `SHA256_IP_ADDRESS` | IPv4 only |
| `GOOGLE_AID` | Android advertising ID |
| `ACXIOM_ID` | LiveRamp identity graph |
| `userInfo` | Must have first and last name, in plain text. From version 202609 you can send them hashed instead: lowercase, no spaces or punctuation, then SHA-256 in hex |
| `externalIds` | Your own ID. Send it with another identifier the first time. LinkedIn remembers the match for one year |

`userIds` must be present even when you identify the person only by `userInfo`, `externalIds` or a Lead Gen Form `lead`. Send `[]` then.[^1]

To have `li_fat_id` later, copy it from the landing page address or the cookie into a hidden form field.[^5] This works without the Insight Tag on the site, as long as the tag exists in Campaign Manager with enhanced conversion tracking on. The cost is view conversions: without the tag, an event identified only by its click ID cannot be credited to an ad that was seen but not clicked, so send a hashed email as well.[^11]

## Batches and limits

Set the header `X-RestLi-Method: BATCH_CREATE` and wrap events in `elements` to send up to 5,000 per request. One invalid record fails the whole batch, so validate first. A token may make 600 requests a minute and 500,000 a day.[^1]

## Deduplication

To send the same conversion from browser and server, create **two rules**, one per source, and send the same event ID from both, in the same ad account. LinkedIn counts the Insight Tag copy and drops the server copy.[^6][^13] The browser side is on [track conversions](doc:linkedin-ads/setup/track-events#event-specific-code).

In reports the Insight Tag rule should then show the higher count. If both are about equal, deduplication is probably not working.[^6] The **Match quality** column on the Conversion tracking page shows which server rules LinkedIn struggles to match.[^11] Click **Active** next to a server rule to see its match rate and the number of deduplicated events.[^10]

LinkedIn contradicts itself here. Its page on conversion types says that tag, API and CSV conversions are not deduplicated for attribution.[^12] So check the count of deduplicated events before you trust a total that adds both rules.
