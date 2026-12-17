---
title: Identity, cookies and consent
summary: The Trade Desk identifies people by its third-party TDID cookie, device IDs and UID2; it reads TCF and GPP consent through the pixel, and takes a Limited Data Use flag for US state opt-outs.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixelUidSupport
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsOverview
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/CookieRealTimeIDTag
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
  - https://unifiedid.com/docs/intro
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-data-deletion-optout-advertiser
order: 3
---

## Cookies and IDs

| ID | Set by | Notes |
|---|---|---|
| **TDID** | The pixel's call to `adsrvr.org` | A third-party cookie, The Trade Desk's main user ID. The pixel reads an existing one or sets a new one |
| `ttd_TDID` | The real-time ID tag, if you install it | A first-party copy of the TDID on your domain, for server-side events |
| Cookie sync | `match.adsrvr.org` | On by default; matches the TDID with other ad tech IDs. Turn off with `enableCookieSyncing: false` in the init call, at a cost to matching |
| **UID2 / EUID** | The UID2 service | Built from email. Optional; needs paperwork through your account manager |

The Trade Desk's docs do not state the TDID cookie's lifetime.

## Consent in Europe and the UK

The pixel reads consent from a CMP that supports the IAB Transparency and Consent Framework (TCF) or the Global Privacy Platform (GPP). Without consent in those signals, The Trade Desk does not log identifiers for the event. The event tag "requires user consent", in The Trade Desk's words: you must obtain it before the tag runs.

For API events, send the consent with each event:

```json
"privacy_settings": [
  { "privacy_type": "GDPR", "is_applicable": true, "consent_string": "<TCF string>" }
]
```

Not run.

## US state opt-outs

Send the visitor's GPP string through `privacy_settings` with `privacy_type: "GPP"`, or add a data processing option to the pixel or API event:

```javascript
data_processing_option: { policies: ["LDU"], region: "US-CO" }
```

Not run. `LDU` (Limited Data Use) is the only policy. `region` is `US-` plus the state code; without it The Trade Desk works out the state from the IP address. It applies only in states with applicable laws.

## UID2 from the pixel

With UID2 enabled, the pixel takes an email address and sends it straight to the UID2 service, not to The Trade Desk. Two ways to supply it:

- **Email macro.** Your page passes the email, raw or normalized and hashed, through a JavaScript function you name.
- **Detect email.** The pixel watches a form field you identify with a CSS selector and reads it when a trigger, such as the submit button, fires.

People can opt out of UID2 at any time through its Transparency and Control Portal. UID2 support is turned on per pixel through the API, and new pixel code is generated afterwards.

## Remove a person's data

`POST /data/deletion-optout/advertiser` removes a user's IDs (TDID, UID2, device IDs, RampID and others) from your segments. Up to 2.5 MB, about 10,000 IDs, per request. UID2 values are case-sensitive.
