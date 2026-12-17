---
title: Data retention and deletion
summary: Ads data manager keeps uploaded and tag data for at most 13 months, Amazon Marketing Cloud keeps most ad event tables for up to five years, and deleting one person's data is possible only through the API.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/privacy-and-security
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/faq
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-marketing-cloud/datasources/data-retention
  - https://advertising.amazon.com/API/docs/en-us/guides/amazon-attribution/how-to
order: 5
---

| Data | Kept |
|---|---|
| Ads data manager datasets, including Ad Tag and Events API data | [[fact:amazon-ads#adm_retention]] at most, then purged automatically |
| Amazon Marketing Cloud ad events (impressions, clicks, conversions, sponsored ads traffic) | Building up to a rolling five years; backfilled to June 2023 |
| Amazon Marketing Cloud audience segments, Store page views, Prime Video events | 13 months |
| Amazon Attribution performance reports | 13 months back |
| Amazon Attribution product reports | 90 days back |

If you need longer history in your own reports, export it on a schedule. Nothing restores data after it ages out.

## Delete a dataset

Open the dataset in Ads data manager and delete it, or use the API. Deletion is permanent. Every destination the dataset was shared to is revoked at once, and audiences and measurement built on it stop.

## Delete one person's data

There is no button for this. Ads data manager's identity deletion endpoint, in beta, removes what you sent for a given person. Plan for it before you need it: a privacy request under GDPR or a US state law has a deadline, and the API needs developer access that a marketing team may not have.

## What Amazon does not store

Ads data manager accepts personal data only as SHA-256 hashes. The Ad Tag hashes email and phone in the browser before sending. IP addresses and browser details still arrive in the request headers, as with any web request, and Amazon may use them for matching.
