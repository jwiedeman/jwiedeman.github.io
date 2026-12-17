---
title: Attribution
summary: The Trade Desk attributes conversions to impressions and clicks using its own models; its public docs do not give the default windows, but you can override attribution per event by naming the impression your own model credits.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
order: 1
---

The Trade Desk links a conversion to an earlier impression or click by matching the user ID on the conversion (TDID, UID2, device ID) with the IDs it saw when it served ads. If the conversion has no ID that matches, it cannot be attributed.

## Windows

The public OpenTTD documentation we read does not describe The Trade Desk's attribution windows, their defaults or how to change them. Ask your account manager, and record the values with your reports; numbers from The Trade Desk mean little without them.

## Use your own attribution

If you or a measurement partner already decide which ad earned a conversion, pass the Trade Desk impression ID you credit in the `imp` field of the [Real-Time Conversion Events API](doc:the-trade-desk/setup/server-side). The Trade Desk then attributes the event to that impression and skips its own models, so the platform's numbers line up with yours.

## Household extension

When creating pixel URL mappings, The Trade Desk recommends turning on household extension (`HouseholdEnabled` in the API). The public docs do not explain how it changes attribution, so ask before relying on it.

## Why numbers differ from your analytics

- The pixel loads only after the page has finished loading; quick exits are not counted.
- Without consent in TCF or GPP, identifiers are not logged, so those conversions cannot be matched.
- Browsers that block third-party cookies hide the TDID.
- View-through conversions never appear as Trade Desk visits in a click-based analytics report.
