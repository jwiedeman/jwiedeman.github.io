---
title: Data Warehouse
summary: Data Warehouse runs large report requests with unlimited rows and a few dimensions Workspace lacks, such as ECID and Purchase ID, and delivers files by email or cloud storage, usually within 72 hours.
status: proven
checked: 2026-12-22
recheck: 2027-01-04
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse.md
    quotes:
      - "They can include an unlimited number of rows in a single request"
      - "Data Warehouse reports the first value encountered in the reporting period."
      - "whereas 'Unspecified' in Data Warehouse refers to values that you classified as \"Unspecified\""
      - "Data Warehouse reports are emailed or sent to a cloud storage provider, and can take up to 72 hours to process."
      - "Data Warehouse automatically zips any file that exceeds 1 MB in size. The maximum email attachment size is 10 MB."
      - "It can be enabled for global and child report suites, but not for rollup report suites."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/component-support.md
    quotes:
      - "The following dimensions can be used in Data Warehouse but are not available in other Adobe Analytics capabilities."
      - "Any metrics using a [participation]"
      - "Zero-based. January = `00`, February = `01`"
      - "Offset by 1900."
      - "Excludes non-persistent cookie visits, unlike the Visits metric in other Adobe Analytics tools."
      - "making it the closer equivalent to the standard [!UICONTROL Visits] metric"
      - "Any [[!UICONTROL Time Spent]]"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/t-dw-create-request.md
    quotes:
      - "In Adobe Analytics, select **[!UICONTROL Tools]** > **[!UICONTROL Data Warehouse]**."
      - "Various tabs are available when creating a Data Warehouse request."
      - "On the [!UICONTROL **Data Warehouse**] page, select [!UICONTROL **Add**]."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/report-suite-tools.md
    quotes:
      - "Grants access to Tools > Data Warehouse in the Analytics top navigation."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse-bp.md
    quotes:
      - "Processing and evaluating this data can take days, or even weeks."
      - "your reports process much faster if you submit a report request for each month"
      - "Data Warehouse reports are generated when the date range requested is complete."
      - "Pathing metrics (entries, exits, bounces, etc.) are not available in data warehouse."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/segment-compatibility.md
    quotes:
      - "Segments using the THEN operator to define ordered visitor navigation sequences are not supported."
      - "\"Equals any of\" and \"Does not equal any of\" operators"
      - "Exclude containers nested within other containers are not supported."
      - "the segment does not appear as an option when you build a Data Warehouse request"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
    quotes:
      - "In most cases, there is no limit to the number of unique values in Data Warehouse reports."
      - "Examples include list variables, list props, merchandising eVars, and marketing channel detail dimensions."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
    quotes:
      - "| October 14, 2026 | January 2027 |"
      - "When a classification value is deleted from a classification set, Data Warehouse now correctly shows a blank."
      - "To align more closely with Analysis Workspace, Data Warehouse now retains spaces in segment values."
      - "| | January 4, 2027 |"
      - "Spaces at the beginning and end of a segment value were removed."
      - "Spaces between words were treated as separators"
      - "some Data Warehouse reports that use segments might return different results"
order: 5
---

Data Warehouse is a request queue for big flat reports. You choose a report suite, dates, dimensions, metrics and perhaps a segment, and Adobe builds a file with no row limit.[^1] Unlike [data feeds](doc:adobe-analytics/use/data-feeds), the result is already aggregated.

## When to use it

- You need every value of a dimension with millions of them. Workspace groups the overflow as "Low-Traffic"; Data Warehouse mostly does not. List variables, list props and merchandising eVars are among the exceptions.[^7]
- You need a dimension only it has: **Experience Cloud Visitor ID**, **IP Address**, **Page URL**, **Purchase ID** or **Visitor ID**.[^2]
- You want a scheduled extract without building a feed pipeline.

Use Workspace for anything interactive, and data feeds for hit-level detail.

## Make a request

1. Open **Tools → Data Warehouse** and select **Add**.[^3] If the menu is missing, you need the **Custom Data Warehouse Report** permission.[^4]
2. Work through the tabs: general settings, the report itself, destination, options, schedule and notification.[^3]
3. Send large results to cloud storage. Files over 1 MB are zipped, and email attachments stop at 10 MB.[^1]

Adobe says to allow [[fact:adobe-analytics#dw_delivery]],[^1] but multi-year reports on a large suite can take days or weeks. A year by month finishes much faster as twelve requests of one month each.[^5]

## How it differs from Workspace

- **First value wins.** It reports the first value in the period,[^1] which can differ from Workspace.
- **Visits means something else.** The Visits metric leaves out visitors who do not keep cookies. **Visits - All Visitors** is the closer match to Workspace.[^2]
- **Dates are encoded.** Years are counted from 1900 and months from zero, so `1260901` is October 1, 2026, not September.[^2]
- **Complete periods only.** A report on the current week is not built until the week is over.[^5]
- **Missing metrics.** There are no entries, exits or bounces,[^5] no time spent, and nothing with participation.[^2] [Calculated metrics](doc:adobe-analytics/use/calculated-metrics) do not work either.
- **Some segments disappear from the list.** Sequential segments, nested excludes and the "equals any of" operator are not supported.[^6]
- **"Unspecified" in a segment on a classification** matches values you classified with that word, not unclassified values as in Workspace.[^1]
- **No rollup suites.**[^1]

## Two changes around January 2027

Old and new extracts of the same request can differ because of two changes in Adobe's release notes:[^8]

- **Deleted classification values** now come out blank instead of lingering. The rollout began on October 14, 2026 and is due to finish in January 2027.
- **Spaces in segment values** will be kept, as in Workspace, from January 4, 2027. Until then, leading and trailing spaces are removed, and "contains" treats each word separately. Check segments whose values include spaces.
