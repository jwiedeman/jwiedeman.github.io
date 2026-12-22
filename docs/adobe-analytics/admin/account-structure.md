---
title: Account structure and report suites
summary: How organizations, login companies, report suites and virtual report suites fit together, and how to create a report suite whose ID, time zone and currency you will not need to change.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/server-call-usage/overage-overview.md
    quotes:
      - "The organization functions like a login company that spans all CX Enterprise products and solutions."
      - "A login company is a collection of report suites used by your organization."
      - "Some organizations have multiple login companies that apply to different parts of the organization."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-overview.md
    quotes:
      - "all newly created metrics apply to all reports suites in the same login company"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-a-report-suite.md
    quotes:
      - "A report suite is a silo of data that Adobe Analytics uses to pull reports."
      - "Click **[!UICONTROL Add Report Suite]**."
      - "Only settings can be copied, not the data."
      - "A report suite ID has a maximum length of 40 bytes. A report suite friendly name has a maximum length of 255 bytes."
      - "Click **[!UICONTROL Create Report Suite]**."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/new-report-suite.md
    quotes:
      - "This ID cannot be changed after it is created. Adobe sets the required ID prefix and it cannot be changed, either."
      - "Large traffic volumes require a longer approval process."
      - "Specifies the default currency used to store all monetary data."
      - "This URL functions as an internal URL filter if you do not explicitly define internal URL filters for the report suite."
      - "this setting prevents multiple URLs for the same web page"
      - "If you do not set this value, Analytics automatically removes the following filenames from URLs"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/general-acct-settings-admin.md
    quotes:
      - "Changing the time zone for a live report suite creates either a spike or gap in report data."
      - "The Base URL does not affect referrer filtering."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/c-workflow-vrs/vrs-create.md
    quotes:
      - "Choosing a time zone is optional."
      - "Defines the amount of inactivity a unique visitor must have before a new visit is automatically started."
      - "apply curation to include, exclude and rename components"
      - "Non-Admin users cannot see the Virtual report suits manager."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
    quotes:
      - "A virtual report suite is nothing more than a segment applied to a report suite."
      - "A virtual report suite is also completely retroactive."
      - "virtual report suites can be assigned to their own permission groups"
      - "Customers pay for secondary server calls"
      - "Offers real-time or \"Current Data\" reporting| No | Yes"
      - "No (Settings are inherited from parent)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-considerations.md
    quotes:
      - "Data Feeds cannot use virtual report suites."
      - "If you use virtual report suites, unique limits are shared, causing individual report suites to show low-traffic as well."
      - "Segments cannot yet be published to Adobe CX Enterprise from a virtual report suite"
      - "wouldn't show an entry page in Virtual report suite B"
      - "Virtual report suites do not report on a different currency than the report suite on which they are based."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
    quotes:
      - "Adobe recommends implementing a global report suite in most cases."
      - "Rollups are a fairly dated feature that aggregates individual report suite data on a daily basis. Rollups do not deduplicate visit or visitor data"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-rs-group.md
    quotes:
      - "Groups let you quickly access multiple report suites that share similar settings or that you commonly edit together."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/processing-rules/pr-copy.md
    quotes:
      - "Always test processing rules in a development report suite before copying them to a production report suite"
order: 1
---

| Level | What it is |
|---|---|
| **Organization** | The company's account across all Adobe CX Enterprise products[^1] |
| **Login company** | A collection of report suites. Large organizations may have several.[^1] A calculated metric works in every suite of its login company[^2] |
| **Report suite** | One silo of data with its own settings, identified by its report suite ID (RSID)[^3] |
| **Virtual report suite** | A segment applied to a report suite,[^7] with its own name and, optionally, its own time zone, visit timeout and component list[^6] |

## Create a report suite

1. Open **Analytics → Admin → Report Suites** and click **Add Report Suite**.[^3]
2. Choose a template, or an existing suite to copy. Only settings are copied, never data.[^3]
3. Fill in the settings:[^4]
   - **Report Suite ID**: letters and numbers only, up to 40 bytes,[^3] starting with a prefix Adobe sets. It can never be changed, so keep it neutral (`examplecomprod`, not `examplespringcampaign`).
   - **Site Title**: the name people see, up to 255 bytes.[^3]
   - **Time Zone**: get it right now. Changing it on a live suite leaves a spike or a gap in the data.[^5]
   - **Base Currency**: all money is stored in it, converted on arrival.
   - **Estimated Page Views Per Day** and **Go Live Date**: tell Adobe what load to expect. Large volumes take longer to approve.
   - **Base URL**: optional. Adobe's page on new suites says it acts as the internal URL filter if you define none; the page on account settings says it has no effect on referrer filtering.[^5] Define the filters yourself.
   - **Default Page**: optional. A file name to strip from URLs, so that `/` and `/start.html` count as one page. Left blank, common names such as `index.html` are stripped anyway.
4. Click **Create Report Suite**,[^3] then configure the variables under **Edit Settings**.

Make a development suite at the same time and send all non-production traffic there. Adobe advises testing processing rules in one before copying them to production.[^11]

## Real or virtual

Adobe recommends one global report suite in most cases,[^9] divided with virtual report suites. A virtual suite adds no server calls, covers the parent's past data as soon as it exists, and can be given its own permissions.[^7]

A second real suite costs a secondary server call for every hit,[^7] but some needs justify it. A virtual suite has these limits:[^8]

- It has no data feed of its own.
- It has no real-time reports, and its settings come from the parent.[^7]
- It shares the parent's unique-value limit, so one busy brand can push another brand's values into "Low-Traffic".
- It cannot publish segments to other Adobe products.
- It cannot report in a different currency from its parent.
- A visit that crosses from site A to site B shows no entry page in site B's virtual suite, because the entry was filtered out.

**Rollup report suites** in older accounts add suites together daily without deduplicating visits or visitors, so their totals run high. Adobe calls them dated.[^9]

A **report suite group** is only a shortcut for opening suites that you often edit together.[^10]
