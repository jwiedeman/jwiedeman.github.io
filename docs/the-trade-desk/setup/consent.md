---
title: Identity, cookies and consent
summary: How The Trade Desk identifies people (the TDID cookie, UID2, device IDs), how its pixel and API take TCF, GPP and Limited Data Use signals, and how to remove a person's data.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.thetradedesk.com/us/privacy
    quotes:
      - 'The TDID has a lifespan of 1 year from the time you last received an ad powered by Platform.'
      - 'Our cookie domain is adsrvr.org.'
      - 'This lifespan may be updated each time your browser encounters our Platform'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'If consent is not provided for the Transparency and Consent Framework (TCF) and Global Privacy Platform (GPP) properties, identifiers for the event will not be logged.'
      - 'By default, universal pixels have cookie syncing enabled'
      - 'To disable cookie syncing, set the enableCookieSyncing property to false'
      - 'Disabling cookie syncing can reduce the accuracy of user matching'
      - 'LDU (Limited Data Use) is currently the only supported value that signals the user''s opt-out.'
      - 'Otherwise, The Trade Desk looks up the geo location based on the IP address.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/CookieRealTimeIDTag
    quotes:
      - 'It doesn''t send consent parameters by default.'
      - 'your domain must be provided to The Trade Desk for GDPR allow-listing, or cookie mapping requests will fail'
      - 'no IAB Transparency & Consent Framework (TCF) consent details are provided, the domain must match one of the pre-approved domains'
      - 'If the consent string is not included when gdpr=1 is passed, we will not write a cookie for the user.'
      - 'The script writes the TDID cookie value to a first-party cookie.'
      - 'By default, the cookie is called ttd_TDID.'
  - url: https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
    quotes:
      - 'you must make sure that appropriate user consent is obtained'
      - 'the tag automatically integrates with the CMP to retrieve the user''s consent choices'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
    quotes:
      - 'Required for the EU unless an exemption has been approved by The Trade Desk Legal team.'
      - 'Only one privacy setting per type is permitted.'
      - '"privacy_type": "GDPR", "is_applicable": true, "consent_string": "12345"'
      - 'This is an alternative to the GPP string in the Privacy settings properties.'
      - 'region Required String The data processing option region'
      - 'Otherwise, we look up the geo location based on the IP address.'
      - 'The user choice processing options are supported only for events from US states where applicable laws and regulations are in effect.'
  - url: https://js.adsrvr.org/up_loader.3.0.0.js
    quotes:
      - 'waitForConsentTimeout=setTimeout(_,1e3)'
      - 'tcfapi consent request timed out'
      - 'tcfapi not a function'
      - 'function==typeof window.__tcfapi'
      - 'function==typeof window.__gpp'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixelUidSupport
    quotes:
      - 'UID2 is supported; EUID will be available soon.'
      - 'get the necessary UID paperwork for signing'
      - 'Both the email macro and detect email options transmit email addresses directly to the UID service, bypassing The Trade Desk servers.'
      - 'The pixel reads the value from the specified input only when the trigger fires.'
      - 'For the email macro option, you need to update the universal pixel JavaScript code.'
      - 'The UID token is stored in the web local storage along with the refresh token.'
      - 'At this moment, only email addresses are allowed.'
      - 'It requires the advertiser''s site to explicitly pass the email value to the universal pixel through JavaScript.'
  - url: https://unifiedid.com/docs/intro
    quotes:
      - 'Consumers can opt out of UID2 at any time through the Transparency and Control Portal.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-data-deletion-optout-advertiser
    quotes:
      - '0 - ID opt-out (default value).'
      - '1 - ID deletion. We''ll delete the ID from your datasets, including data segments and REDS feeds.'
      - 'thereby limiting its targeting in your campaigns'
      - 'The total request size may not exceed 2.5 MB, which is approximately 10,000 IDs.'
      - 'A 200 OK status code does not indicate complete success. Always check the FailedLines array for line-level errors.'
      - 'Pass all IDs and tokens without changing the case.'
      - 'Only one of the supported ID types is allowed per object in the Items array'
order: 3
---

## IDs and where they live

| ID | Where | Notes |
|---|---|---|
| **TDID** | Cookie on `adsrvr.org` | The Trade Desk's main web ID. Lasts one year, and the year can restart whenever the browser meets the platform again[^1] |
| `ttd_TDID` | First-party cookie on your domain | A copy of the TDID, written by the optional [real-time ID tag](doc:the-trade-desk/setup/server-side#get-the-tdid-to-your-server)[^3] |
| **UID2** | Your site's local storage[^7] | Made from an email address. Does not depend on third-party cookies |

The pixel also syncs the TDID with other ad companies' IDs by default. To stop that, add `enableCookieSyncing: false` to the `init` call. Matching gets less accurate.[^2]

## Consent in Europe and the UK

The pixel reads the visitor's choice from a consent platform that supports the IAB's Transparency and Consent Framework (TCF) or Global Privacy Platform (GPP).[^6] Without consent in those signals, the event's identifiers are not logged.[^2] You are responsible for getting consent before the tag collects anything.[^4]

**Load the consent platform before the pixel.** If no consent platform is on the page when the version 3 loader initializes, the loader reads no signal at all. If a TCF platform is there, it gets one second to answer. A later answer is ignored, and the visitor is treated as covered by GDPR with no consent string.[^6] This is undocumented; we read it in the loader's code on December 22, 2026.

The **real-time ID tag** needs separate work. It sends no consent parameters by default, so you have to add `gdpr` and `gdpr_consent` to its request yourself. A European site's domain must also be given to The Trade Desk for its allow-list. Requests under GDPR that carry no TCF consent fail if the domain is not on it.[^3]

For API events from the EU, `privacy_settings` is required unless The Trade Desk's legal team has approved an exemption:[^5]

```json
"privacy_settings": [
  { "privacy_type": "GDPR", "is_applicable": true, "consent_string": "TCF_STRING" }
]
```

Send one entry per privacy type. Two of the same type are rejected.[^5]

## US state opt-outs

Send the visitor's GPP string in `privacy_settings` with `privacy_type: "GPP"`, or use this shorter option in a pixel or API event:[^5]

```javascript
data_processing_option: { policies: ["LDU"], region: "US-CO" }
```

Neither sample was run. `LDU` (Limited Data Use) is the only policy. `region` is `US-` plus the state code. The API reference marks it as required, but both it and the pixel guide say The Trade Desk uses the IP address if it is missing.[^2][^5] For server events that must be the visitor's address, not your server's. The option has no effect in states without an applicable law.[^5]

## UID2 from the pixel

UID2 needs signed paperwork, arranged through your technical account manager.[^7] The European version, EUID, is listed as coming soon for the pixel.[^7] There are two ways to supply the email address:[^7]

- **Detect email.** You name the form field and the button. The pixel reads the field when the button is used. Your existing pixel code stays the same.
- **Email macro.** Your page passes the address, raw or hashed, through a function you name. You must install newly generated pixel code.

Either way the address goes straight to the UID2 service, not to The Trade Desk. Phone numbers do not work through the pixel.[^7] Your privacy notice and consent text need to cover this, because an email address is collected for advertising. People can opt out of UID2 at any time in its Transparency and Control Portal.[^8]

## Remove a person's data

Call `POST /data/deletion-optout/advertiser` with the person's IDs, and **set `RequestType` to 1**. The default, 0, only opts the ID out of your segments. Type 1 deletes it from your datasets, including segments and REDS feeds.[^9]

- Up to 2.5 MB per request, about 10,000 IDs, with one ID in each object.[^9]
- UID2 and EUID values are case-sensitive.[^9]
- A `200 OK` reply can still contain failures. Read `FailedLines`.[^9]

Copies you have already exported from REDS are yours to delete.
