---
title: Data retention and log-level data
summary: REDS log files are removed 99 days after the event and hourly feeds after 90. Uploaded segment members expire after 90 days by default. The Trade Desk keeps pseudonymous data for up to 18 months and strips identifiers from some rows before you get them.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/REDSDataPrivacyRetention
    quotes:
      - 'All records from the feeds are removed after 99 days.'
      - 'If no user consent was given, remove the record from REDS delivery.'
      - 'If no user consent was given, scrub personal data from the record and include the scrubbed record in REDS delivery.'
      - 'the unaltered record (except for the last octet in the IP address) will be included in REDS delivery'
      - 'This option requires additional review and approval by The Trade Desk.'
      - 'If not, feeds will be processed as Scrub Personal Data.'
      - 'The following data is scrubbed for EU health advertisers, regardless of the GDPR processing option chosen above.'
      - 'Personal data fields include TDID, Device ID, IP Address, Latitude, Longitude, and Postal Codes.'
      - 'the string indicates an opt-out, yes, then we may not use any data from the request'
      - 'Last octet of the IP address is replaced with a zero or x Zip Code Removed Combined Identifier Removed'
      - 'TDID Hashed DeviceAdvertisingID Hashed'
      - 'All conversion data is removed.'
      - 'The processing preferences may be specified on each REDS feed'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/HourlyPerformanceFeeds
    quotes:
      - 'Feeds are retained for 90 days after generation and then removed.'
  - url: https://www.thetradedesk.com/us/privacy
    quotes:
      - 'We retain the pseudonymous data that the Platform collects for up to 18 months. After 18 months (often sooner) the data is de-identified or aggregated and stored for up to 3 additional years.'
      - 'This retention policy does not apply to client or partner data.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
    quotes:
      - 'User Change Log (last 90 days)'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/REDSGetStarted
    quotes:
      - 'All configurations are subject to business approval.'
      - 'Ingest data at least once per day to maintain data integrity and timeliness.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/ReportingGetStartedAdvertiser
    quotes:
      - 'Raw, log-level and hourly aggregated data delivered via Amazon S3 and Snowflake (only for REDS).'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/FirstPartyDataIntegration
    quotes:
      - 'the amount of time this user is to remain active in the segment. The default 30-day TTL is most commonly used.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-data-advertiser-firstparty
    quotes:
      - 'The maximum TTL is 180 days (259200 minutes)'
      - 'The default TTL is 90 days (129600 minutes).'
      - 'When the TTL has expired, the user will no longer be used for targeting.'
order: 4
---

| Data | Kept for |
|---|---|
| A person in a first-party segment you upload | 90 days by default, 180 at most. You set it per upload with `TTLInMinutes`.[^8] The vendor's sample script uses 30 days[^7] |
| REDS (Raw Event Data Stream), the log-level feeds | 99 days from the event[^1] |
| Hourly performance feeds | 90 days from when the file was made[^2] |
| User change log | 90 days[^4] |
| Pseudonymous data in the platform | Up to 18 months, then de-identified or aggregated and stored for up to 3 more years[^3] |

The 18-month policy does not cover client or partner data.[^3] We found no published limit for aggregated reports, so ask before you rely on them for year-on-year work.

A segment that is uploaded once and never refreshed empties itself when that time runs out. If an audience shrinks to nothing after a month or three, check this first.

## Copy the log files out

REDS arrives through Amazon S3 or Snowflake.[^6] You have to ask for it, and each setup needs approval.[^5] The Trade Desk recommends loading the data at least once a day.[^5] A pipeline that breaks unnoticed for more than 99 days has lost rows for good, so alert on missing files.

## What is altered before you get it

Some rows arrive incomplete on purpose. If your join rate on user ID drops, look here first.

| Row | What happens[^1] |
|---|---|
| EEA or UK, no consent, **Exclude Row** | The row is dropped |
| EEA or UK, no consent, **Scrub Personal Data** | User and device IDs become zeros; IP address, coordinates and postal codes are removed |
| EEA or UK, **Pass-Through** | Only the last part of the IP address is removed. Needs approval, adds a consent feed you must process, and works only if the partner is registered on the IAB's global vendor list; otherwise the rows are scrubbed |
| EU health advertisers | Always scrubbed, whichever option you chose |
| US state with a privacy law, opt-out signal present | User and device IDs become zeros, the last part of the IP address is masked, zip code is removed |
| Political advertisers | User and device IDs are hashed, the last part of the IP address is masked |
| Conversions from a third-party provider | All conversion data is removed |

You choose the option separately for each feed.[^1] Use the same one for impressions and conversions, or the two will not match up.

To remove one person's data, see [consent](doc:the-trade-desk/setup/consent#remove-a-persons-data).
