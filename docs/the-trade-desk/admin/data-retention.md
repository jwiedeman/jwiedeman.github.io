---
title: Data retention and log-level data
summary: REDS log-level feeds keep records for 99 days, and The Trade Desk scrubs or drops identifiers for GDPR regions, US opt-outs and political advertisers before delivering them.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/REDSDataPrivacyRetention
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-data-deletion-optout-advertiser
  - https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
order: 4
---

REDS (Raw Event Data Stream) delivers row-level impressions, clicks, conversions and video events to your own storage. Records are removed from the feeds **99 days** after the event. Copy what you need before then.

The public docs do not state how long aggregated reports in the platform are kept.

## What gets changed before delivery

| Traffic | What happens |
|---|---|
| From the EEA or UK | Depends on the processing option you pick per feed: drop the row, scrub personal fields, or pass through with the last IP octet removed. Pass-through adds a separate GDPR consent feed |
| EU health advertisers | Always scrubbed, whatever the option |
| US states with privacy laws, with an opt-out signal | TDID and device ID zeroed, last IP octet removed, zip code removed |
| Political advertisers | TDID, device ID and combined identifier hashed; last IP octet removed |
| Conversions from a third-party provider | Conversion data removed |

"Scrubbed" means TDID and device ID replaced with zeros, and IP address, latitude and longitude, postal and zip codes removed.

## Delete a person's data

Use `POST /data/deletion-optout/advertiser` to remove IDs from your segments. See [consent](doc:the-trade-desk/setup/consent#remove-a-persons-data).

## User audit history

The User Management Platform's change log covers the last 90 days.
