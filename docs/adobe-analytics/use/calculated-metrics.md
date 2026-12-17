---
title: Calculated metrics
summary: Calculated metrics combine metrics, segments and statistical functions at report time, so they work on past data without any implementation change.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-reference/cm-functions.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/calculated-metrics/cm-reference/cm-adv-functions.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
order: 3
---

A calculated metric is a formula over other metrics, built in **Components → Calculated metrics** or from the + beside Metrics in a project. Because it is computed when a report runs, it works on all past data and needs no implementation change. Calculated metrics belong to the login company, so one definition works in every report suite.

## What you can put in one

- **Arithmetic** on metrics and numbers: `Orders / Visits`, `Revenue - Event 12`.
- **Segmented metrics**: drag a segment onto a metric to count only part of it, such as Visits from new visitors or Revenue from mobile.
- **Basic functions**: Mean, Median, Count, Column Sum, Column Max and Min, Row Max, Percentile, Round, Absolute Value and others.
- **Advanced functions**: If, And, Or, comparisons, cumulative and rolling values, approximate count distinct of a dimension, regression (linear, log, power and more), T-test, Z-score, confidence and lift.
- **Format**: decimal, percent, currency or time, with decimal places and polarity (whether up is good).
- **Attribution**: a non-default attribution model per metric in the definition.

The Adobe Analytics Foundation Pack for CX Enterprise is limited to basic calculated metrics; whether you have the advanced functions depends on your contract.

## Examples

| Metric | Definition |
|---|---|
| Conversion rate | Orders ÷ Visits, formatted as percent |
| Average order value | Revenue ÷ Orders, currency |
| Visitors who searched | Unique Visitors with a "search used" visit segment applied |
| Distinct products viewed | Approximate Count Distinct (Product) |

## Limits worth knowing

- **Row versus table functions.** Some functions compute per row (Row Max), others across the whole column (Column Sum, Mean). Mixing them gives results that look wrong until you know which is which.
- **Fallout and some tools reject them.** Fallout visualizations and some other features do not accept calculated metrics.
- **Participation.** Participation can be switched on in the event settings for up to 100 events; for more, build a participation metric here.
- **Customer Journey Analytics does not import them automatically.** Existing calculated metrics are recreated or migrated with Adobe's migration tools when you move.
