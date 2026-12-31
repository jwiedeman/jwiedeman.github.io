---
title: Calculated metrics
summary: A calculated metric in Adobe Analytics is a formula over existing metrics, worked out when the report runs. How to build one, examples, the functions, participation metrics and limits.
status: proven
checked: 2026-12-30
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
      - "Access these functions by selecting **[!UICONTROL Show all]**"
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
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/workflow/cm-workflow.md
    quotes:
      - 'By default, only administrators can create calculated metrics'
      - 'select **[!UICONTROL Components]** from the menu, and select **[!UICONTROL Create metric]**'
      - 'select **[!UICONTROL Create metric from selection]**'
      - 'the calculated metric is defined as a project-only metric'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/workflow/c-build-metrics/m-metric-type-alloc.md
    quotes:
      - 'for the reporting period in every line item'
      - 'it displays identical data to its non-calculated-metric counterpart'
      - '100% credit to every dimension value seen by a visitor.<br/>Column totals are overstated'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/workflow/c-build-metrics/participation-metric.md
    quotes:
      - 'Participation metrics are used to quantify how individual values for a dimension (like Page Views) contribute to, or participate in visits that contain a specific metric'
      - 'select **[!UICONTROL Use a non-default attribution model]**'
      - 'select **[!UICONTROL Visits]** for the [!UICONTROL Container]'
order: 3
---

A calculated metric in Adobe Analytics is a formula over existing metrics, such as orders divided by visits. It is worked out when the report runs, so it needs no implementation change and covers past data. One definition works in every report suite of the login company.[^1] Take care with custom events, though: `event12` can mean something different in each suite.

## Create one

1. In a Workspace project, choose **Components → Create metric**. By default only administrators can; others need the **Calculated Metric Creation** [permission](doc:adobe-analytics/admin/roles).[^9]
2. Name it, then drag metrics, segments and functions into **Definition**.
3. Set the format, decimals and polarity.
4. Check the preview, then click **Save**.

For a quick one, right-click a metric's column header in a table and choose **Create metric from selection**. If you pick a function there, the metric exists only in that project.[^9]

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
| Share of all orders | Orders ÷ Orders with the metric type **Grand total**, formatted as percent |
| Bounce rate without link hits | Single Page Visits ÷ Entries, formatted as percent |
| Searches per searching visit | Searches event ÷ Visits inside a "visit used search" segment |
| Running total | Cumulative (Revenue), by day |
| Orders that this page took part in | Orders with **Participation** attribution, see [below](#participation-metrics) |

**Standard** uses the row's own number. **Grand total** uses the total for the period on every row, which is how you get a share.[^10]

## Participation metrics

A participation metric gives full credit for a success event to every value seen in the visit, not only the last one. It answers "which pages were part of visits that ended in an order?"[^11]

1. Create a calculated metric and drag the event, such as Orders, into **Definition**.
2. Click the gear on the metric and turn on **Use a non-default attribution model**.
3. Choose **Participation** as the model and **Visits** as the container, then **Apply** and save.[^11]

Use it to rank, not to add up. An order in a visit with five pages counts once for each of the five, so the rows come to more than the real number of orders; Adobe warns that column totals are overstated.[^10]

The other route is to switch participation on in the event's settings, for up to 100 custom events.[^6] The calculated metric is easier to undo and leaves the report suite as it is.

## Functions

The basic functions:[^3]

| Group | Functions |
|---|---|
| Down a column | Column Sum, Column Maximum, Column Minimum, Count, Row Count, Mean, Median, Percentile, Quartile, Standard Deviation, Variance |
| Across a row | Row Sum, Row Max, Row Min |
| One number | Absolute Value, Round, Square Root, Exponent, Power Operator, Modulo |

The advanced ones, which appear when you select **Show all** under **Functions**:[^4]

| Group | Functions |
|---|---|
| Logic | If, And, Or, Not, Equal, Not Equal, Greater Than, Less Than, and the "or equal" versions |
| Counting and running totals | Approximate Count Distinct, Cumulative, Cumulative (Average) |
| Testing | T-Test, Z-Test, T-Score, Z-Score, Cdf-T, Cdf-Z, Confidence (Lower), Confidence (Upper) |
| Trend lines | Linear, Log, Exponential, Power, Quadratic and Reciprocal Regression, each with slope, intercept, correlation coefficient and predicted Y |
| Rounding and math | Ceiling, Floor, Log Base 10, Natural Log, Cube Root, Pi, and the trigonometric functions |

Many have an **include zeros** choice. It decides whether empty rows pull down a mean or a minimum.[^3] Adding a second metric to a table can bring in rows where the first is zero, and the average changes although the data did not.

## Limits worth knowing

- **Some tools reject them.** Fallout, cohort tables, Data Warehouse, segments and Analytics for Target do not accept calculated metrics.[^1]
- **Row and table functions differ.** A table function, such as Column Sum, gives the same output on every row. A row function, such as Row Max, compares the metrics within one row.[^3]
- **Table filters are ignored by functions that work across rows.** Column Sum, Mean, Percentile and similar functions still use the unfiltered rows when you add a custom filter to the table.[^5] Use a segment instead.
- **Nested metrics are expanded.** A calculated metric used inside another is expanded into its formula.[^2] Adobe does not say whether a later change to the inner metric reaches the outer one, so check both.
- **Customer Journey Analytics does not pick them up by itself.**[^8] See [what carries over](doc:adobe-analytics/use/customer-journey-analytics).
