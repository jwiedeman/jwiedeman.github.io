---
title: APIs and bulk files
summary: The Display & Video 360 API manages campaigns, Structured Data Files edit them in bulk, the Bid Manager API runs reports, and the Data Manager API takes conversions and Customer Match lists.
status: proven
checked: 2026-12-23
recheck: 2027-01-28
sources:
  - url: https://developers.google.com/display-video/bulk-tools
    quotes:
      - "You can programmatically manage most Display & Video 360 resources, such as advertisers, creatives, and line items"
      - "Creating or editing resources requires uploading files manually through the Display & Video 360 interface"
      - "Provides regularly-generated event level Display & Video 360 and Campaign Manager 360 performance data"
      - "Requires the use of Google Cloud Storage"
      - "Regularly imports Display & Video 360 resource data, using Display & Video 360 API resource formats, into BigQuery"
      - "Doesn't support creating or updating Display & Video 360 resources"
      - "the generated files are very large"
      - "Due to the number of restrictions and requirements regarding report dimensions and metrics"
      - "we recommend that you build reports in the Display & Video 360 interface first"
  - url: https://developers.google.com/display-video/api/structured-data-file/format
    quotes:
      - "SDFs have a limit of 10,000 entries"
      - "SDFs can also be generated and downloaded using the Display & Video 360 API"
      - "This format can only be used to retrieve existing Display & Video 360 resource settings"
      - "display name values instead of numeric IDs"
      - "An SDF file is of a format specific to a version"
      - "The following versions and file types are supported: v11"
  - url: https://developers.google.com/bid-manager
    quotes:
      - "It lets you build and run report queries, and download the resulting report file"
  - url: https://developers.google.com/data-manager/api/devguides/events/cm360/offline
    quotes:
      - "send offline conversions to a Floodlight activity for Campaign Manager 360, Display & Video 360, and Search Ads 360"
  - url: https://developers.google.com/ads/blog/posts/2026/12/promoting-display-video-360-api-v5
    quotes:
      - "v5 is now our recommended version"
      - "firstPartyAndPartnerAudiences no longer supports creating audiences or managing Customer Match membership"
      - "To manage Customer Match audiences, upgrade to the Data Manager API"
      - "The top-level inventorySources service (including create, patch, and accessor-edit methods) has been removed"
      - "existing deal and auction package IDs have changed"
      - "v4 will be deprecated and sunset in the coming months"
      - "create, update, and delete video performance ads"
      - "writes to YouTube line items, ad groups, and their targeting remain excluded"
  - url: https://developers.google.com/display-video/api/guides/getting-started/overview
    quotes:
      - "These user profiles need Admin, Standard, or Read only permissions for the necessary partners or advertisers"
      - "ask an existing Admin user to create a user profile for your Google Account(s)"
      - "contact our sales team"
      - "the Display & Video 360 API doesn't use developer tokens"
      - "access to the API depends on Google Cloud project setup, OAuth 2.0 with user or service account credentials"
  - url: https://developers.google.com/display-video/api/guides/concepts/general/user-permissions
    quotes:
      - "You can retrieve most resources with get or list calls. This doesn't include User resources"
      - "You can only retrieve User resources"
      - "You can retrieve, create, and update all resources"
  - url: https://developers.google.com/display-video/api/guides/tasks/grant-user-access/overview
    quotes:
      - "Verify that your Service Account is a Display & Video 360 user with an Admin user role"
      - "https://www.googleapis.com/auth/display-video-user-management, required by user methods"
  - url: https://developers.google.com/display-video/api/limits
    quotes:
      - "Total requests per minute per project: 1500"
      - "Write requests per minute per project: 700"
      - "Total requests per minute per advertiser per project: 300"
      - "Write requests per minute per advertiser per project: 150"
      - "firstPartyAndPartnerAudiences.editCustomerMatchMembers media.upload"
      - "Each request to a write-intensive method counts as 5 write requests"
      - "Increases cannot be requested for Display & Video 360 API quota limit"
  - url: https://developers.google.com/display-video/api/deprecations
    quotes:
      - "v5 December 11, 2026 Not announced Not announced"
      - "v4 March 27, 2025 Not announced Not announced"
      - "v3 October 31, 2023 April 2, 2025 October 7, 2025"
      - "Requests made to the version return an error"
  - url: https://developers.google.com/display-video/api/structured-data-file/deprecation
    quotes:
      - "There will generally be three supported versions of Structured Data Files (SDF) at any given time"
      - "The minimum deprecation period for most versions will be 6 months"
      - "v9.2 June 29, 2026 January 28, 2027"
      - "The default SDF version will be increased to the next oldest version 4 weeks before sunset"
      - "After the sunset date, deprecated versions will no longer be available"
  - url: https://developers.google.com/display-video/api/guides/concepts/structured-data-files/partial-sdf-upload
    quotes:
      - "Partial SDF is only supported for Line Item SDFs"
      - "This column is required in every Partial SDF and must be populated in every file entry"
      - "In order to update any column in a column group, all columns in that group must be present in the file"
      - "Any changes made to a line item between file download and partial SDF upload will be overwritten if the relevant column is included"
      - "that empty value will be saved as the new value for that line item setting"
order: 3
---

| Tool | Does | Watch for |
|---|---|---|
| **Display & Video 360 API** | Manages most things in the account from code: advertisers, line items, creatives[^1] | Version 5 can write responsive YouTube ads for some line items, but not YouTube line items or ad groups[^5] |
| **Structured Data Files** (SDF) | CSV files for editing many items offline[^1] | The API can generate and download them,[^2] but changes must be uploaded by hand in the interface[^1] |
| **Bid Manager API** | Builds and runs reports, and downloads the result[^3] | Google recommends building the report in the interface first, because of the many restrictions on dimensions and metrics[^1] |
| **Data Manager API** | Sends [offline conversions](doc:display-video-360/setup/server-side) to Floodlight[^4] and manages Customer Match lists[^5] | A separate Google API, not part of the DV360 one |
| **Reporting Data Transfer** | Regular files of event-level performance data[^1] | Very large files, delivered through Google Cloud Storage[^1] |
| **BigQuery connector** | Copies account settings into BigQuery[^1] | Cannot create or change anything in DV360[^1] |

## Access

The DV360 API has no developer token to apply for. It needs a Google Cloud project, OAuth 2.0 with a user or service account, and a DV360 user behind that account. The user needs the Admin, Standard or Read only [role](doc:display-video-360/admin/roles) on each partner or advertiser. An existing Admin adds it; an organization without DV360 has to go through Google's sales team.[^6]

Read only can fetch most things but not users. Standard can create and change most things, and only read users. Admin can change everything.[^7] To manage users through the API, use a service account that is an Admin of the partner, with the extra `display-video-user-management` scope.[^8]

## API versions

Version 5 has been generally available since December 11, 2026. Version 4 has no end date yet,[^10] but Google says it will be deprecated and shut down "in the coming months", so build on 5.[^5] Version 3 stopped on October 7, 2025, and calls to a retired version return an error.[^10]

Moving from 4 to 5 is more than a new URL. The methods that create Customer Match lists or change their members are gone. So is the top-level `inventorySources` service, including its methods for creating and changing inventory sources. Deals and auction packages have new IDs, so do not reuse stored ones.[^5]

## API quotas

| Requests per minute | Total | Writes |
|---|---|---|
| Per Cloud project | 1,500 | 700 |
| Per advertiser, per project | 300 | 150 |

A few heavy methods, such as media uploads, count as 5 writes each. Google does not raise these limits on request.[^9] Spread the work across advertisers, or use SDF for one large edit.

## SDF versions and limits

- A file holds up to 10,000 entries, and its columns must match its SDF version. The QA format shows names instead of IDs and is for reading only.[^2]
- Google usually keeps three versions alive and gives at least 6 months' notice for most. Versions 9, 9.1 and 9.2 end on January 28, 2027, which leaves 10, 10.1 and 11. The default version moves up 4 weeks before a version ends, so check any process that relies on the default.[^11]
- A **partial upload** sends only some columns, for line items only. The Line Item Id column is always required. Columns come in groups, and a group must be complete. An empty cell is saved as an empty value, and your columns overwrite any edits made in DV360 since you downloaded the file.[^12]
