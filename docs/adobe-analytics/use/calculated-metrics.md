---
title: Calculated metrics
summary: Calculated metrics combine metrics, segments and statistical functions at report time, so they work on past data without any implementation change.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-overview.md
    quotes:
      - "enable you to analyze your data without having to change your implementation"
      - "that are derived at report run time, without having to change the implementation"
      - "all newly created metrics apply to all reports suites in the same login company"
      - "the Adobe Analytics Foundation Pack for CX Enterprise is limited to basic calculated metrics"
      - "Some [!DNL Analytics] features do not allow the use of calculated metrics"
      - "[!UICONTROL Fallout] in [!UICONTROL Analysis Workspace]"
      - "[!UICONTROL Cohort Analysis] in Analysis Workspace"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/workflow/c-build-metrics/cm-build-metrics.md
    quotes:
      - "You can select between **[!UICONTROL Decimal]**, **[!UICONTROL Time]**, **[!UICONTROL Percent]**, and **[!UICONTROL Currency]**."
      - "In the popup dialog you can define the type of metric and an attribution model."
      - "You can add a static number to your calculated metric definition."
      - "The preview covers the last 90 days"
      - "Specify whether an upward trend of the calculated metric displays as"
      - "When you use a calculated metric as part of your definition, the calculated metric is expanded."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-reference/cm-functions.md
    quotes:
      - "A table function is one where the output is the same for every row of the table. A row function is one where the output is different for every row of the table."
      - "Maximum of the columns of each row."
      - "The function returns the total of all values in that column for each row."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-reference/cm-adv-functions.md
    quotes:
      - "Returns the approximated distinct count of dimension items for the selected dimension."
      - "## Cumulative (Average)"
      - "## T-Test {#t-test}"
      - "## Linear Regression: Slope"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-table/workspace-totals.md
    quotes:
      - "custom table filters do not impact the following"
      - "Calculated metrics with functions that calculate across rows in a freeform table"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - "You can enable participation for up to 100 custom events. Beyond that, you can create participation metrics in the"
  - url: https://helpx.adobe.com/legal/product-descriptions/adobe-analytics.html
    quotes:
      - "as of January 1, 2024, Adobe is not offering any purchases, upsells, or renewals of this offering"
  - url: https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
    quotes:
      - "Any existing calculated metric in the traditional Analysis Workspace is not ported to Customer Journey Analytics."
order: 3
---

A calculated metric is a formula over other metrics. It is worked out when the report runs, so it needs no implementation change and covers past data. One definition works in every report suite of the login company.[^1] Take care with custom events, though: `event12` can mean something different in each suite.

## What you can put in one

- **Arithmetic** on metrics and fixed numbers.[^2]
- **Segments**, to count only part of a metric, such as revenue from mobile visits.[^1]
- **Functions**: basic ones such as mean, median and percentile,[^3] and advanced ones such as cumulative averages, regression, T-test and approximate count distinct.[^4]
- **An attribution model** for each metric in the formula.[^2]
- **Format and polarity**: decimal, time, percent or currency, and whether a rise is good or bad.[^2]

The builder previews the last 90 days while you edit.[^2] Compare that preview with a number you already trust before you share the metric.

The old Foundation Pack is limited to basic arithmetic, formats and allocation.[^1] Adobe stopped selling and renewing it on January 1, 2024.[^7]

## Examples

| Metric | Definition |
|---|---|
| Conversion rate | Orders ÷ Visits, formatted as percent |
| Average order value | Revenue ÷ Orders, formatted as currency |
| Visitors who searched | Unique Visitors inside a "visit used search" segment |
| Distinct products | Approximate Count Distinct (Product) |

## Limits worth knowing

- **Some tools reject them.** Fallout, cohort tables, Data Warehouse, segments and Analytics for Target do not accept calculated metrics.[^1]
- **Row and table functions differ.** A table function, such as Column Sum, gives the same output on every row. A row function, such as Row Max, compares the metrics within one row.[^3]
- **Table filters are ignored by functions that work across rows.** Column Sum, Mean, Percentile and similar functions still use the unfiltered rows when you add a custom filter to the table.[^5] Use a segment instead.
- **Nested metrics are expanded.** A calculated metric used inside another is expanded into its formula.[^2] Adobe does not say whether a later change to the inner metric reaches the outer one, so check both.
- **Participation.** It can be switched on for up to 100 custom events in the report suite settings. For more, build the metric here.[^6]
- **Customer Journey Analytics does not pick them up by itself.**[^8] See [what carries over](doc:adobe-analytics/use/customer-journey-analytics).
