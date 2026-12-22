---
title: Attribution
summary: The interface now credits conversions with multi-touch attribution while scheduled and API reports stay on last touch. Lookback and deduplication windows are set per advertiser.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/OpenMeasurement
    quotes:
      - 'in the platform UI use multi-touch attribution by default. Last-touch versions of these metrics stay available.'
      - 'Performance 100 days, Performance Lifetime, Data Elements, and Category Element'
      - 'The KPI Performance card in the platform UI uses last-touch attribution.'
      - 'Campaigns bid, deliver, and optimize based on last-touch results.'
      - 'Scheduled reports and API reports stay on last touch.'
      - 'Each impression is scored on attention multiplied by duration.'
      - 'Connected TV (CTV) uses a 90-day lookback window. Every other channel keeps the window you already have set.'
      - 'CTV and video usually gain credit and mobile display usually loses it'
      - 'recent weeks rise as late conversions arrive'
      - 'Multi-touch attribution results appear automatically, with no setup required.'
      - 'Open Measurement results are directional.'
      - 'It doesn''t cover other demand-side platforms (DSPs) or platforms.'
      - 'Free conversion data from Attain for eligible advertisers.'
      - 'Attain data is available in North America only.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/AdvertiserNews/news/doc/ReleaseNotes
    quotes:
      - 'Open Measurement (open beta) December 1, 2026'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/AdvertiserCreate
    quotes:
      - 'attributionClickLookbackWindowInSeconds: 5184000'
      - 'conversionDedupeWindowInSeconds: 60'
      - 'A 30-day impression attribution window credits any conversion made within 30 days after an impression is served.'
      - 'do not count toward attribution credit and are not included in any reports'
      - 'if conversion events occur on different pages (but with the same TDID and tracking tag ID) within the deduplication window, they are still counted as separate conversions'
      - 'choose to ignore the referrer URL for deduplication when defining the attribution windows for the advertiser'
      - 'specify all required properties for the advertiser, such as attribution and deduplication windows'
      - 'For conversions, set the ConversionDedupWindowInSeconds property to 0.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataOfflineMeasurement
    quotes:
      - 'The default de-duplication window setting is 60 seconds, but it can be extended up to 90 days.'
      - 'De-duplication is controlled by the user within advertiser preferences in the UI.'
      - 'Only conversions with the offline conversion time within the last 29 days are attributed.'
      - 'tracking tag ID, TDID or DAID, advertiser ID, campaign ID, monetary value, and order ID match'
      - 'buyers must also set up campaign reporting columns in the UI'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/CrossDeviceTargeting
    quotes:
      - 'It is the only vendor available for household cross-device reporting and attribution.'
      - 'For CTV campaigns, be sure to select the household graph ID for Identity Alliance (11). For all other campaigns, use the person graph.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
    quotes:
      - 'The Trade Desk attributes the event to the impression ID specified in the imp property.'
      - 'This bypasses The Trade Desk attribution models'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'When creating pixel mappings, enable household extension'
      - 'If a user leaves the page before it is loaded ("bounces away"), the user will not be tracked.'
      - 'identifiers for the event will not be logged'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/HourlyPerformanceFeeds
    quotes:
      - 'Total number of conversions from both click attribution conversion count and view attribution conversion count.'
order: 1
---

The Trade Desk credits a conversion to ads the same person or household saw or clicked earlier. Two models now run side by side, so **find out which one a number comes from before you compare it with anything**.

## Multi-touch and last touch

Open Measurement, in open beta since December 1, 2026,[^2] made multi-touch the default in part of the platform.

| Where | Model[^1] |
|---|---|
| Conversions, CPA, revenue and ROAS in the interface | Multi-touch by default. Last-touch versions are still available |
| Performance 100 days, Performance Lifetime, Data Elements and Category Element reports | Multi-touch by default |
| KPI Performance card | Last touch |
| Scheduled reports and reports from the API | Last touch |
| Bidding and optimization | Last touch |

The last row matters most. The interface may show connected TV earning conversions while the bidder still optimizes toward whatever ran last.

Multi-touch scores each impression on attention multiplied by duration and splits the credit by score. Connected TV and video usually gain credit, and mobile display usually loses it. Recent weeks keep rising as late conversions arrive, so do not judge last week yet.[^1]

You do not have to set anything up if you use your own pixels. Free purchase data from Attain is available to some North American advertisers. The Trade Desk itself calls the results directional, and they cover only media bought through it.[^1]

## Lookback windows

Each advertiser has a click window and an impression window. A conversion outside the window gets no credit and appears in no report. Both must be set when the advertiser is created,[^3] and we found no published default. The Trade Desk's example uses 5,184,000 seconds, which is 60 days.[^3]

Under multi-touch, connected TV always uses 90 days. Other channels keep your setting.[^1]

Write the windows down next to every report you share. A long impression window makes The Trade Desk look better than a tool that counts only clicks.

## Deduplication

A repeat conversion inside the deduplication window is counted once. The guide for offline conversions gives a default of 60 seconds, extendable to 90 days in the advertiser preferences,[^4] and the advertiser setup example uses 60 seconds too.[^3] Setting `ConversionDedupWindowInSeconds` to 0 in the API turns deduplication off.[^3]

By default, two conversions with the same TDID and tracking tag still count separately if they came from different page addresses. You can tell the platform to ignore the address.[^3] Consider that if your confirmation page has the order number in its URL, but be careful with long windows: online, the documented rule does not mention the order ID, so two real orders could be merged.

For offline conversions the rule also compares value and order ID, and only conversions from the last 29 days are attributed.[^4]

## Across devices and households

To credit a purchase on a phone to an ad on a television, choose a cross-device vendor on each of the campaign's reporting columns. Identity Alliance is the only one that works at household level. Use its household graph for connected TV and the person graph for everything else.[^5] The Trade Desk also says to turn on household extension when you create pixel mappings,[^7] but does not explain what it does to attribution.

## Use your own attribution

If your own model or a measurement partner decides which ad gets the credit, send that ad's impression ID in the `imp` field of the [conversion API](doc:the-trade-desk/setup/server-side). The Trade Desk then credits that impression and skips its own models.[^6]

## Why the numbers differ from your analytics

- Totals include view-through conversions as well as clicks.[^8] Your analytics tool sees no Trade Desk visit for those.
- Visitors who leave before the page has loaded are not tracked, and without consent no identifier is logged.[^7]
- Browsers that block third-party cookies hide the [TDID](doc:the-trade-desk/setup/consent#ids-and-where-they-live).
