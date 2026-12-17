---
title: APIs and bulk files
summary: The Display & Video 360 API manages campaigns, Structured Data Files edit them in bulk, the Bid Manager API runs reports, and the Data Manager API takes conversions.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/display-video/api/guides/getting-started/overview
  - https://developers.google.com/display-video/api/structured-data-file/format
  - https://developers.google.com/bid-manager
  - https://support.google.com/displayvideo/answer/2723011
  - https://developers.google.com/ads/blog/posts/2026/05/data-manager-api-now-supports-sending
order: 3
---

| Tool | Does | Notes |
|---|---|---|
| **Display & Video 360 API** | Creates and reads partners' advertisers, campaigns, insertion orders, line items, targeting, creatives and users | Needs a Google Cloud project, and a DV360 user with Admin, Standard or Read only on the partner or advertiser |
| **Structured Data Files** (SDF) | CSV files to download, edit and upload many items at once, in the interface or through the API | Up to 10,000 rows a file. Each file must match its SDF version. A QA format with names instead of IDs is read-only |
| **Bid Manager API** | Creates and runs report queries and fetches the results | Once the DoubleClick Bid Manager API; the name stayed after the product was renamed |
| **Data Manager API** | Sends offline conversions to Floodlight | See [server-side](doc:display-video-360/setup/server-side) |

Only Admin, Standard and Read only roles can use the DV360 API; Reporting only and the creative and planning roles cannot. A DV360 Admin must add the user first; an organization without DV360 must go through Google's sales team.

Both the API and SDF are versioned, and Google's developer pages list several SDF versions side by side. Check the release notes and the SDF version your partner uses before building on either; we do not list version numbers here because they change.
