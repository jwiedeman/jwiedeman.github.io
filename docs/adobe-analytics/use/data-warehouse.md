---
title: Data Warehouse
summary: Adobe Analytics Data Warehouse exports large reports with no row limit as CSV or Tableau files, sent to cloud storage or email. How to request one, limits, and Data Warehouse vs data feeds.
status: proven
checked: 2026-12-30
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
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/dw-request-report-destinations.md
    quotes:
      - 'We recommend using a cloud account or email for your report destination'
      - 'only SSE-S3 encryption is supported'
      - 'You must provide a Role ARN (Amazon Resource Name) that Adobe can use'
      - 'Your Google Cloud project ID'
      - 'The path to the SAS token in Azure Key Vault'
      - 'Email accounts can be used only with Data Warehouse'
      - 'Folders must already exist; feeds throw an error if the specified path does not exist'
      - 'Do not include `ftp://` at the beginning of the URL'
      - 'Other users cannot use or view cloud accounts that you configure'
      - 'Accounts that you share cannot be unshared'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/dw-request-report-options.md
    quotes:
      - 'Delivers reports in a CSV file format'
      - 'Delivers reports in a Tableau Data Extract (TDE) file format'
      - 'Disable this option to specify the number of rows to include'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/create-request/dw-request-scheduling.md
    quotes:
      - 'Sends the report as a one-time report'
      - 'The frequency with which reports are delivered'
      - 'is available only when the [!UICONTROL **Date ranges**] option'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse-requests-manage.md
    quotes:
      - 'Your organization has too many Data Warehouse requests running. The request is paused until other data requests complete'
      - 'The report generated successfully but could not be delivered'
      - 'Resends the report file that was previously generated'
      - 'By default, you can view only the requests that you create'
      - 'System administrators can view all requests'
      - 'Only requests that are configured to run on a schedule can be edited'
      - 'Fields that can''t be edited are dimmed'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/ftp-and-sftp/c-sftp/ftp-sftp-dw.md
    quotes:
      - 'Only port 22 is used when requesting a Data Warehouse report'
      - 'If there is a two-factor challenge, delivery of the report will fail'
      - 'is in the `.ssh` directory within the root directory of the user you log in with'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/home.md
    quotes:
      - 'Every row is an individual hit, and every column is a variable'
      - 'Receive an hourly or daily export of raw data'
      - 'Use a request wizard to retrieve a spreadsheet output of data'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/metrics/time-spent.md
    quotes:
      - 'Report Builder (called ''total time spent''), Data Warehouse'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-table/freeform-table.md
    quotes:
      - 'Each dimension row can show up to 400 rows, before pagination occurs.'
order: 5
---

Adobe Analytics Data Warehouse is an export tool for large reports: you pick a report suite, dates, dimensions, metrics and perhaps a segment, and Adobe builds a file with no row limit[^1] and sends it to your cloud storage or email. Allow [[fact:adobe-analytics#dw_delivery]].[^1]

Despite the name, it is not a database you can query. To load Analytics data into your own warehouse hit by hit, use [data feeds](doc:adobe-analytics/use/data-feeds).

## When to use it

- You need every value of a dimension with millions of them. Workspace groups the overflow as "Low-Traffic"; Data Warehouse mostly does not. List variables, list props and merchandising eVars are among the exceptions.[^7]
- You need a dimension only it has: **Experience Cloud Visitor ID**, **IP Address**, **Page URL**, **Purchase ID** or **Visitor ID**.[^2]
- You want a scheduled extract without building a feed pipeline.

Use Workspace for anything interactive, and data feeds for hit-level detail.

## Data Warehouse, data feeds or Workspace

| | Data Warehouse | Data feeds | Workspace |
|---|---|---|---|
| You get | A finished report: one row per combination of dimensions[^14] | Raw data: one row per hit, one column per variable[^14] | A table on screen |
| Rows | Unlimited[^1] | Every hit | 400 on a page[^16] |
| Unique values | Unlimited in most cases[^7] | The raw value on each hit | "Low-Traffic" above [[fact:adobe-analytics#unique_threshold]][^7] |
| Timing | Once, or hourly to yearly[^11] | Hourly or daily[^14] | At once |
| Sent to | Cloud storage or email[^9] | Cloud storage; no email[^9] | |
| Work needed | None, open the file | A loader, lookups and filters | None |

A simple rule: if you can describe the finished table, request it from Data Warehouse. If you will want to ask new questions of the same data later, set up a feed.

## Make a request

1. Open **Tools → Data Warehouse** and select **Add**.[^3] If the menu is missing, you need the **Custom Data Warehouse Report** permission.[^4]
2. Work through the tabs: general settings, the report itself, destination, options, schedule and notification.[^3]
3. On **Report destination**, choose [where the file goes](#send-it-to-s3-google-cloud-azure-ftp-or-email).
4. On **Report options**, choose **CSV** or **Tableau (TDE)**. **Return all rows** gives the full result; turn it off to set a number of rows.[^10]
5. On **Scheduling options**, send it now or repeat it daily, weekly, monthly or yearly. **Hourly** appears only when the date range is **Last hour**.[^11]

Large requests can take longer than Adobe's [[fact:adobe-analytics#dw_delivery]].[^1] Multi-year reports on a large suite can take days or weeks. A year by month finishes much faster as twelve requests of one month each.[^5]

## Send it to S3, Google Cloud, Azure, FTP or email

The destinations Adobe recommends, and what each needs:[^9]

| Destination | You supply |
|---|---|
| Amazon S3 | A role ARN that Adobe can use. Only SSE-S3 encryption works |
| Google Cloud Platform | A project ID |
| Azure RBAC | Application ID, tenant ID and secret |
| Azure SAS | The same, plus a key vault URI and secret name |
| Email | One or more addresses. Files over 1 MB are zipped, and attachments stop at 10 MB[^1] |

**FTP and SFTP** still work, but Adobe calls them legacy and advises against them. For FTP, enter the host without `ftp://`, and create the folder first: a missing folder makes the delivery fail.[^9] For SFTP, use port 22, put Adobe's public key in the user's `.ssh` folder, and turn off two-factor login for that user, or delivery fails.[^13]

A cloud account belongs to the person who set it up unless they share it with the organization, and a shared account cannot be unshared.[^9] Set up a shared one before the first scheduled request, so that reports do not depend on one employee.

## A request that is late or missing

- **Open the request.** On the Data Warehouse page, click its name to see when it started. **Rate Limited** means that your organization has too many requests running, and this one waits for them.[^12]
- **Check the delivery.** Select the request and then **View history**. **Error - Failure To Send** means that the report was built but could not be delivered: fix the destination, then choose **Resend report**.[^12]
- **Check the dates.** A report on a week that is not over will not start.[^5]
- **Check who made it.** You see only your own requests unless the owner made theirs visible. Administrators see all of them.[^12]
- **To change a request**, it must be a scheduled one, and some fields stay locked.[^12] Otherwise make a new one.

## How it differs from Workspace

- **First value wins.** It reports the first value in the period,[^1] which can differ from Workspace.
- **Visits means something else.** The Visits metric leaves out visitors who do not keep cookies. **Visits - All Visitors** is the closer match to Workspace.[^2]
- **Dates are encoded.** Years are counted from 1900 and months from zero, so `1260901` is October 1, 2026, not September.[^2]
- **Complete periods only.** A report on the current week is not built until the week is over.[^5]
- **Missing metrics.** There are no entries, exits or bounces,[^5] no reloads, no time spent, and nothing with participation.[^2] Another Adobe page lists **Total seconds spent** as available here,[^15] so look for it in the metric list if you need it. [Calculated metrics](doc:adobe-analytics/use/calculated-metrics) do not work either.
- **Some segments disappear from the list.** Sequential segments, nested excludes and the "equals any of" operator are not supported.[^6]
- **"Unspecified" in a segment on a classification** matches values you classified with that word, not unclassified values as in Workspace.[^1]
- **No rollup suites.**[^1]

## Two changes around January 2027

Old and new extracts of the same request can differ because of two changes in Adobe's release notes:[^8]

- **Deleted classification values** now come out blank instead of lingering. The rollout began on October 14, 2026 and is due to finish in January 2027.
- **Spaces in segment values** will be kept, as in Workspace, from January 4, 2027. Until then, leading and trailing spaces are removed, and "contains" treats each word separately. Check segments whose values include spaces.
