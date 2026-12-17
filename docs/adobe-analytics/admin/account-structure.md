---
title: Account structure and report suites
summary: How organizations, login companies, report suites and virtual report suites fit together, and how to create a report suite whose ID, time zone and currency you will not need to change.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-a-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/new-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/rollup-report-suite.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/admin-console/permissions/product-profile.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/new-rs/t-create-rs-group.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/export/data-warehouse/data-warehouse-bp.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
order: 1
---

| Level | What it is | Managed in |
|---|---|---|
| **Organization** | Your company's Adobe account (ID ending `@AdobeOrg`), shared by every Adobe product you license | Admin Console |
| **Login company** | A group of report suites. Segments and calculated metrics are shared across every suite in it. Most organizations have one | Adobe, at provisioning |
| **Report suite** | One dataset with its own variables, rules and settings. Identified by its report suite ID (RSID) | Analytics → Admin → Report Suites |
| **Virtual report suite** | A saved segment on a report suite, with its own name, permissions, component list and optionally a different time zone or visit timeout | Components → Virtual report suites |

## Create a report suite

1. Open **Analytics → Admin → Report Suites** and click **Add Report Suite**.
2. Choose a predefined template, or an existing suite whose settings (not data) you want to copy. Copying variables from a well-configured suite is the usual choice.
3. Fill in:
   - **Report Suite ID**: letters and numbers only, up to 40 bytes, with a prefix Adobe sets for your company. It **cannot be changed**, and it appears in every hit and integration, so make it neutral (`examplecomprod`, not `examplespringcampaign`).
   - **Site Title**: the friendly name, up to 255 bytes. This can change.
   - **Time Zone** and **Base Currency**: all reporting uses them. Changing them later splits your history.
   - **Estimated Page Views Per Day** and **Go Live Date**: Adobe uses them for capacity. Large estimates take longer to approve.
   - **Base URL** and **Default Page**: optional helpers for internal URL filters and for treating `/` and `/index.html` as one page.
4. Click **Create Report Suite**, then configure variables in **Edit Settings**.

Make a development suite at the same time, and give non-production sites its RSID.

## Real or virtual

Prefer one global suite plus virtual report suites. A virtual report suite costs no server calls, applies to all historical data the moment it is created, can curate the components its users see, and is a permission boundary. It shares the parent's variables, rules and classifications.

Use a separate real suite only when a team needs things a virtual suite cannot give: its own variable settings, its own data feed, real-time reports, or truly separate data. Sending each hit to two real suites (multi-suite tagging) bills a secondary server call for the second.

Rollup report suites still appear in older accounts. They add child suites together nightly without deduplicating visitors, support no segments or breakdowns, include no history from before a child was added, and could only be viewed in Reports & Analytics, which is retired. Treat them as legacy.

## Report suite groups and settings

Many settings can be edited for several suites at once by selecting them together in the Report Suite Manager. Processing rules are the exception: they are edited per suite and copied. A report suite group saves a selection for reuse.
