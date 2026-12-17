---
title: APIs
summary: The Analytics 2.0 reporting and admin API, the collection APIs, and the classification, data repair, livestream, privacy and MCP interfaces, now that the 1.4 API is shut down.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2026.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/c-data-insertion-api/c-data-insertion-api.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/analytics-tools.md
  - https://developer.adobe.com/analytics-apis/docs/2.0/guides/faq/
order: 6
---

| API | Does | Notes |
|---|---|---|
| **Analytics 2.0 API** | Runs reports (the same engine as Workspace) and manages segments, calculated metrics, date ranges, projects, users and report suite settings | [developer.adobe.com/analytics-apis/docs/2.0](https://developer.adobe.com/analytics-apis/docs/2.0/). Rate limit [[fact:adobe-analytics#api_rate_limit]] |
| **Data Insertion API** | Sends one hit per request, server-side | See [server-side collection](doc:adobe-analytics/setup/server-side) |
| **Bulk Data Insertion API** | Sends CSV batches of hits | Adobe's choice for new server-side collection |
| **Edge Network API** | Sends XDM events to a datastream | Shared with the Web SDK |
| **Classifications API** | Uploads and downloads classification set data | JSON Lines, CSV or TSV |
| **Data Repair API** | Edits or deletes certain columns in stored data | For mistakes such as personal data collected by accident |
| **Livestream API** | A stream of hits as they are collected, before visit-level processing | Moved under the 2.0 APIs in 2023 |
| **Privacy Service API** | Access and delete requests for a person | Part of Adobe Experience Platform; requires [labeling](doc:adobe-analytics/admin/data-retention) |
| **Media Collection API** | Sends streaming media sessions | See [streaming media](doc:adobe-analytics/setup/streaming-media) |
| **Analytics MCP servers** | Let AI assistants that speak the Model Context Protocol query and build Analytics components | Permissions **MCP Full Access** and **MCP Read-only Access** |

## Authentication

Create a project in Adobe Developer Console, add the Adobe Analytics API, and choose **OAuth Server-to-Server** credentials. The account is tied to a product profile, and the API can do only what that profile allows: a profile without a report suite returns nothing for it. Users need the **Developer** role on the profile to create integrations.

JWT (service account) credentials could not be created after May 1, 2024 and had to be migrated by January 1, 2025. WSSE authentication was shut down with the 1.4 API.

## The 1.4 API

The 1.4 API (SOAP and REST, with WSSE shared secrets) reached end of life on **August 31, 2026**. Anything still calling it, including the legacy Report Builder add-in, old Power BI connectors and many in-house scripts, has stopped working. Its equivalents live in the 2.0 API; Data Sources uploads still have an FTP route.

## Practical notes

- **Breakdowns cost requests.** The reporting endpoint breaks down one dimension item per request, so a 50-row table broken down by another dimension takes about 50 calls. Plan around the rate limit.
- **Ask for new days only.** Adobe advises requesting the new day's data and merging it with what you have, instead of re-pulling a full range.
- **For bulk data, do not use the reporting API.** Data feeds and Data Warehouse are built for large extracts and do not count against the rate limit.
