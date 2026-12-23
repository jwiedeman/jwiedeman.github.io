---
title: APIs
summary: The Analytics 2.0 reporting and admin API, the collection APIs, and the classification, data repair, livestream, privacy and MCP interfaces, now that the 1.4 API is shut down.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.adobe.com/analytics-apis/docs/2.0
    quotes:
      - "perform almost any action that you can perform in the user interface"
      - "such as the creation of segments or calculated metrics"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/faq
    quotes:
      - "The enforced rate limit for API calls is 12 requests every 6 seconds per user"
      - "currently time out at 60 seconds"
      - "API calls return a 429 HTTP response code"
      - "Make multiple, smaller requests instead of a large, single request"
      - "Do not poll for new data faster than a 30 minute interval"
      - "request the new day's data and merge it with the existing data from previous days"
  - url: https://developer.adobe.com/analytics-collection-apis/
    quotes:
      - "One hit per request, real time None"
      - "You track streaming audio or video server-side without the Media SDK"
      - "Gzip-compressed CSV files uploaded as multipart/form-data"
      - "One media event per request, real time, grouped into a session"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/import/c-data-insertion-api/c-data-insertion-api.md
    quotes:
      - "If you are working on a new implementation of server-side collection, Adobe recommends using the Bulk Data Insertion API"
  - url: https://developer.adobe.com/data-collection-apis/docs
    quotes:
      - "These endpoints offer both authenticated and non-authenticated methods to send data to Adobe"
      - "You can call data collection endpoints directly instead of using the Web SDK or Mobile SDK"
      - "Usage of these endpoints requires the Streaming Media Collection Add-on"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/endpoints/classifications/
    quotes:
      - "do not create classification datasets"
      - "Retrieves the output of an export"
      - "importing JSON classification datasets smaller than 50 MB"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/sets/data-files.md
    quotes:
      - "50MB is the maximum file size for browser and API uploads"
      - "For API uploads, use the `.tsv` extension instead (or `.json` or `.csv`)"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/endpoints/data-repair/
    quotes:
      - "The Data Repair API is a paid service"
      - "events/metrics, merchandising variables, and some other variable types are not available"
      - "permanently deletes or edits existing Adobe Analytics data"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/endpoints/livestream/
    quotes:
      - "Traffic is streamed to the client on a hit or impression basis"
      - "Contact Customer Care to provision the stream"
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/privacy-service/home.md
    quotes:
      - "submit requests to access and delete personal customer data from Adobe CX Enterprise applications"
  - url: https://developer.adobe.com/analytics-mcp/docs/guides/permissions
    quotes:
      - "Connect to the MCP server, find and describe components, run reports, and set session defaults"
      - "Everything that MCP Read-only Access allows, plus creating and updating segments"
      - "product administrators automatically receive full MCP access"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/
    quotes:
      - "OAuth User: Use your own account to authenticate with the API"
      - "OAuth Server to Server: Use a server to server account to authenticate with the API"
      - "Under the Permissions tab, assign the desired permissions to the product profile"
      - "Once the desired permissions are set, click the Developers tab"
      - "Include your Organization ID in the x-gw-ims-org-id header of every request"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
    quotes:
      - "are dependent on the net permissions of all profiles that the user has developer access to"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
    quotes:
      - "Adobe I/O will not allow new JWT credentials to be created beginning May 1, 2024"
      - "must migrate to Adobe I/O OAuth Server-to-Server credentials by **January 1, 2025**"
  - url: https://developer.adobe.com/analytics-apis/docs/1.4/guides/eol/
    quotes:
      - "Effective August 31, 2026, Adobe has retired the Adobe Analytics 1.4 API and WSSE authentication"
      - "If any of your API projects call api*.omniture.com, they use the retired Adobe Analytics 1.4 APIs"
      - "The Data Insertion API is also not retired"
      - "if you use the 1.4 Data Sources or Classifications APIs to enhance your data, you must migrate those workflows"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2021.md
    quotes:
      - "1.4 SOAP Analytics APIs"
      - "On **October 20, 2021**, the following Analytics Legacy API services reached their end-of-life date and were shut down"
  - url: https://developer.adobe.com/analytics-apis/docs/2.0/guides/endpoints/reports/breakdowns
    quotes:
      - "When requesting a breakdown report, use the metricsFilters and dimension parameters to request the additional dimension"
      - "you can specify it with the itemValue parameter within the metricFilter object"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/data-feed-overview.md
    quotes:
      - "Data feeds are a powerful way to get raw data out of Adobe Analytics"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
    quotes:
      - "They can include an unlimited number of rows in a single request"
order: 6
---

| API | Does | Notes |
|---|---|---|
| **Analytics 2.0 API** | Runs reports and manages components such as segments and calculated metrics; covers almost everything the interface does[^1] | Rate limit [[fact:adobe-analytics#api_rate_limit]], then HTTP 429. Requests time out after 60 seconds[^2] |
| **Data Insertion API** | Sends one hit per request, server-side, with no authentication[^3] | See [server-side collection](doc:adobe-analytics/setup/server-side) |
| **Bulk Data Insertion API** | Sends batches of hits as compressed CSV files[^3] | Adobe's choice for new server-side collection[^4] |
| **Edge Network API** | Sends events to Adobe's Edge Network, with or without authentication[^5] | An alternative to the Web SDK and Mobile SDK, for code neither supports[^5] |
| **Classifications API** | Uploads and downloads classification data. It cannot create a classification set[^6] | JSON, CSV or TSV files up to 50 MB[^7] |
| **Data Repair API** | Deletes or edits stored data for good | Paid extra. Cannot touch events or merchandising variables[^8] |
| **Livestream API** | Streams hits as they are processed | Customer Care has to set up each stream[^9] |
| **Privacy Service API** | Access and delete requests for a person[^10] | See [data retention](doc:adobe-analytics/admin/data-retention) |
| **Media Collection API** | Sends streaming media events without the Media SDK, one per request[^3] | See [streaming media](doc:adobe-analytics/setup/streaming-media). The Edge version needs the Streaming Media add-on[^5] |
| **Analytics MCP server** | Lets AI assistants that speak the Model Context Protocol run reports and, with full access, create components[^11] | Permissions **MCP Read-only Access** and **MCP Full Access**. Product administrators always have full access[^11] |

## Authentication

In Admin Console, open the product profile, set its permissions, and add the person on its **Developers** tab. Then create a project in Adobe Developer Console, add the Adobe Analytics API, and choose **OAuth Server to Server** for a script or **OAuth User** for a tool that acts as a person. Every request also needs your organization ID in the `x-gw-ims-org-id` header.[^12]

The API can do only what the developer's product profiles allow, all of them added together.[^13] If none of those profiles includes a report suite, the API cannot report on that suite.

Old JWT (service account) credentials could not be created after May 1, 2024 and had to be replaced by January 1, 2025.[^14]

## The 1.4 API is gone

Adobe shut down the 1.4 API and WSSE authentication on August 31, 2026. Any script that calls `api.omniture.com`, or `api3` to `api5` on the same domain, has stopped working.[^15] The SOAP version had already closed on October 20, 2021.[^16] Scripts that used it for Data Sources or classifications must move to the 2.0 API. The Data Insertion API is not affected.[^15]

## Practical notes

- **Breakdowns cost requests.** A breakdown fixes the parent item in a filter and asks for the second dimension,[^17] so breaking down a 50-row table one row at a time takes 50 calls. Filter by `itemValue` when you already know the text, which saves the call that looks up its ID.[^17]
- **Ask for new days only.** Adobe advises requesting the new day and merging it with what you have, sending several small requests instead of one large one, and polling no more often than every 30 minutes.[^2]
- **For bulk data, do not use the reporting API.** [Data feeds](doc:adobe-analytics/use/data-feeds) deliver raw hits,[^18] and a [Data Warehouse](doc:adobe-analytics/use/data-warehouse) report has no row limit.[^19]
