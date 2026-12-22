---
title: "Offline conversions"
group: "Identity and attribution"
order: 9
terms: ["offline conversions", "offline conversion"]
summary: "Sending phone, store and CRM sales back to the ad platforms: save the click ID with the lead, upload daily, and stay inside each platform's age limit."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "capture any available click identifiers (such as gclid, gbraid, or wbraid URL parameters)"
      - "match the transaction to the lead record in your CRM"
      - "Schedule a daily job to export closed sales"
      - "Must be after the click time and include a timezone offset"
      - "Unique transaction ID per conversion action to prevent duplicate imports and support future adjustments."
      - "Conversions that include only user-provided data are still useful"
      - "to track ads that led to sales in the offline world, such as over the phone or through a sales rep"
      - "row-level errors are returned in partial_failure_error"
      - "its click occurred before this conversion's click-through window"
      - "had no offline conversion upload requests between December 17, 2025, and June 15, 2026"
  - url: https://developers.google.com/google-ads/api/docs/conversions/getting-started
    quotes:
      - "click-through lookback window in days (1 to 90 for most types; 1 to 60 for call types)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
    quotes:
      - "If a conversion is uploaded more than 90 days after the last click, it will not be imported."
      - "Make sure that the conversion time is after the click time."
      - "Once auto-tagging of MSCLKID is enabled"
      - "Set the time zone once in"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/offline-events/
    quotes:
      - "you should upload transactions within 62 days of the conversion"
      - "If any `event_time` in `data` is greater than 7 days in the past, we return an error for the entire request and process no events."
      - "For offline and physical store events with `physical_store` as `action_source`"
      - "We recommend uploading in real time or on a daily basis"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api?view=li-lms-2026-11
    quotes:
      - "Conversion time should be within 90 days."
  - url: https://developers.snap.com/marketing-api/Conversions-API/OfflineEvents
    quotes:
      - "Warning issued (event still processed)"
      - "API Warning - Old Timestamp"
      - "Events can only be attributed to swipe/click ads within this window"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
      - "caps the expiry of any cookies set in the HTTP response to 7 days"
---

An offline conversion is a sale the website never sees: a deal closed by a sales rep, a phone order, a purchase in a store. Ad platforms accept them as uploads.[^1] Without them, bidding learns to buy cheap form fills, because the form is the last thing the platform saw.

## Save the click ID when the lead arrives

An upload needs something that ties the sale to the ad. The best key is the click ID in the landing page address: `gclid`, `gbraid` or `wbraid` for Google Ads, `msclkid` for Microsoft.[^1][^3] It cannot be recovered later, so capture is the step to get right.

1. Turn on auto-tagging in the ad account, so that clicks carry an ID.
2. On the landing page, read the ID and store it.
3. Put it in a hidden field on every form, and save it on the lead in your CRM, exactly as it came. Do not lowercase it.
4. When the deal closes, look up the lead and send the ID with the sale time, value and currency.

Do not count on a cookie to bridge the gap between visits. Safari deletes cookies written by JavaScript after 7 days without interaction,[^7] so a buyer who clicks today and fills in the form in two weeks may arrive with no ID. A cookie set by your own server, with consent, avoids that limit, unless Safari judges the server to be a third party in disguise and caps the cookie at 7 days.[^7]

A hashed email or phone number is the second key. Google says uploads with only that are still useful.[^1] The formatting rules differ by platform; see [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

## Check your sales cycle against the age limits

| Platform | Limit |
|---|---|
| Google Ads | Rejected if the click is older than the conversion action's click window,[^1] which can be at most 90 days for most types[^2] |
| Microsoft Advertising | Not imported if uploaded more than 90 days after the last click[^3] |
| LinkedIn | Conversion time within the past 90 days[^5] |
| Meta | Events sent as `physical_store`: within 62 days of the sale. Other events: within 7[^4] |
| Snapchat | Older than 62 days gives a warning but is still processed[^6] |

These limits do not measure the same thing. Google's and Microsoft's run from the ad click, so a deal that takes five months is out of reach however promptly you upload it. LinkedIn's and Meta's run from the sale, so only a late upload is refused. The platform's [attribution window](doc:concepts/tracking/attribution-windows) still decides whether an ad gets the credit.

If deals take longer than the limit, upload an earlier step instead, such as "qualified lead" or "quote sent", with a value based on how often that step becomes a sale. It arrives in time to help bidding.

## Upload without spoiling the numbers

- **Send daily.** Google's documented workflow is a daily job, and Meta recommends real time or daily.[^1][^4]
- **Include the time zone.** Google requires an offset in the sale time, and both Google and Microsoft want the sale to be later than the click.[^1][^3] A CRM export in local time without an offset can fail this for sales made soon after the click.
- **Send a unique order ID.** In Google Ads it stops a repeated upload from counting twice, and it is the handle for later corrections.[^1]
- **Batch by age for Meta.** For ordinary events, one that is more than 7 days old rejects the whole request.[^4]
- **Read the errors.** Google's API returns failures row by row inside an otherwise accepted request,[^1] so a job that checks only for success can lose sales for months.

Keep the online form and the offline sale as two separate conversions, and let bidding use only one of them. Otherwise each customer is counted once as a lead and again as a sale.

## Set it up

For Google, first check [which upload routes are open to you](doc:google-ads/setup/server-side#ways-to-send). The Google Ads API now refuses projects that were not already uploading offline conversions before June 15, 2026.[^1]

[Google Ads](doc:google-ads/setup/server-side), [Microsoft Advertising](doc:microsoft-advertising/setup/server-side), [Meta](doc:meta-ads/setup/server-side), [LinkedIn](doc:linkedin-ads/setup/server-side).
