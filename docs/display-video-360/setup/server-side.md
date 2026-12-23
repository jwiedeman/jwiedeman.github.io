---
title: Server-side and offline conversions
summary: Run Floodlight tags in a server container, or send offline conversions to a Floodlight activity through the Data Manager API, which added DV360 support in 2026.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/fl-setup
    quotes:
      - "Google Tag Manager supports Floodlight Counter tags and Floodlight Sales tags in the server container"
      - "Set up the Google Analytics: GA4 client"
      - "Select the Conversion Linker tag type"
      - "found as the value of src= in a generated Floodlight tag snippet"
      - "This is also found as the value of type= in a generated Floodlight tag snippet"
      - "This is also found as the value of cat= in a generated Floodlight tag snippet"
      - "To signal that it goes to Floodlight, prepend x-dc-"
      - "you can remove any equivalent Floodlight tags in a web container to avoid data duplication"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/transformations
    quotes:
      - "Redact incoming information by excluding event parameters from tags"
  - url: https://business.safety.google/adscookies/
    quotes:
      - "FPGCLDC Analytics, Advertising, Security Campaign Manager, Display & Video 360, Search Ads 360 90 days"
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "The Google tag sends the user's preferences to the server container by adding consent parameters to the HTTP request"
      - "Google product tags in the server are consent-aware"
      - "you only need to set up consent mode in the web container"
      - "ad_storage: denied - Blocks HTTP requests and cookie use"
  - url: https://developers.google.com/ads/blog/posts/2026/05/data-manager-api-now-supports-sending
    quotes:
      - "Thursday, May 28, 2026"
      - "The Data Manager API has introduced support for sending offline conversion events to Google Marketing Platform products"
  - url: https://developers.google.com/data-manager/api/devguides/events/cm360/offline
    quotes:
      - "send offline conversions to a Floodlight activity for Campaign Manager 360, Display & Video 360, and Search Ads 360"
      - "can't populate Floodlight audience lists in Campaign Manager 360 or Display & Video 360"
      - "To build audiences from first-party data for Display & Video 360, use Customer Match"
      - "review diagnostics with requestStatus.retrieve"
  - url: https://developers.google.com/data-manager/api/devguides/events/cm360/offline/send-events
    quotes:
      - "Set the accountType to FLOODLIGHT_CONFIG and the accountId to the Floodlight configuration ID"
      - "The Floodlight activity ID of a Floodlight conversion"
      - "Set adIdentifiers with at least one of the following: gclid matchId leadId (for lead form ads) dclid impressionId mobileDeviceId encryptedUserIds"
      - "You can't send userData on its own"
      - "attribution using this identifier isn't available yet"
      - "must be hashed using the SHA-256 algorithm and encoded using hexadecimal (hex) or Base64 encoding"
      - "eventTimestamp Required"
      - "to true to check your request for fast-fail errors without ingesting any data"
      - "If the matching conversion occurred within the past 28 days, the event is treated as an adjustment to the matching conversion"
      - "If the matching conversion is older than 28 days, the event is recorded as a new conversion"
  - url: https://developers.google.com/data-manager/api/devguides/events/cm360/conversion-adjustments
    quotes:
      - "You can adjust a conversion if its eventTimestamp is no more than 28 days before the eventTimestamp of the adjustment"
      - "If the transactionId is empty, the Data Manager API always creates a new conversion"
      - "If you leave out conversionCount, it defaults to 1 and overwrites the recorded quantity"
order: 4
---

## Floodlight in a server container

Server-side Google Tag Manager has Floodlight Counter and Floodlight Sales tags. The container also needs a Conversion Linker tag and the GA4 client, which receives the events from the browser.[^1] Building the container is covered in [Google Tag Manager: server-side](doc:google-tag-manager/setup/server-side).

Each Floodlight tag asks for three identifiers, which you can read from the activity's generated snippet:[^1]

| Field in Tag Manager | In the snippet |
|---|---|
| Advertiser ID | `src=` |
| Group Tag String | `type=` |
| Activity Tag String | `cat=` |

To pass a custom Floodlight field such as `match_id`, put `x-dc-` in front of its name in the GA4 event, giving `x-dc-match_id`. Once the server tags work, remove the same Floodlight tags from the web container, or conversions will be sent twice.[^1]

The server can strip fields before a tag sees them.[^2] Google also lists a first-party cookie called `FPGCLDC` for DV360, which lasts 90 days.[^3] We take it to be the server-set version of `_gcl_dc`; Google's list does not say.

None of this is a way around consent: the browser sends the visitor's choices with each request, and Google's server tags follow them. When `ad_storage` is denied, the server Floodlight tags send nothing.[^4]

## Offline conversions through the Data Manager API

On May 28, 2026, Google announced that the Data Manager API takes offline conversions for DV360, Campaign Manager 360 and Search Ads 360.[^5] Use it for sales that close by phone or in a CRM.

1. **Save an identifier with the lead.** Capture the [`dclid` or `gclid`](doc:display-video-360/reference/click-ids) from the landing page URL, for example in a hidden form field. Every event needs at least one of `dclid`, `gclid`, `matchId`, `impressionId`, `mobileDeviceId` or `encryptedUserIds`. Hashed email or phone can be added but is not enough alone. `leadId` is accepted, but conversions that carry only that are not attributed yet.[^7]
2. **Name the destination.** Use account type `FLOODLIGHT_CONFIG` with your Floodlight configuration ID, and put the Floodlight activity ID in `productDestinationId`.[^7]
3. **Build the event.** `eventTimestamp` is required. Add the value, currency and a `transactionId` that is unique within the activity. Hash email addresses, phone numbers and names with SHA-256, encoded as hex or Base64.[^7]
4. **Test, then send.** `validateOnly: true` checks an `events.ingest` request without recording anything.[^7] After a real one, read the result with `requestStatus.retrieve`.[^6]

We have not run this against a live Floodlight configuration.

### Repeats are adjustments, not duplicates

An event with the same activity and `transactionId` as an earlier conversion changes that conversion, if the two `eventTimestamp` values are no more than 28 days apart. If the original is older, the event counts as a new conversion. So does every event without a `transactionId`. An adjustment that leaves out `conversionCount` resets the quantity to 1.[^8] Do not resend old files to be safe: it can inflate the totals.

### No audiences

Offline conversions sent this way do not fill Floodlight audience lists. Google points to Customer Match for that.[^6]

## If GA4 already has the conversions

Before building a second upload, check whether [bidding on GA4 conversions](doc:display-video-360/use/attribution#bidding-on-ga4-conversions) covers the need. To see whether tags and offline sources are healthy, use the [activity's data source check](doc:display-video-360/setup/install#check-it).
