---
title: Analysis Workspace
summary: Analysis Workspace is where reports are built from panels, tables and charts, and it replaced Reports & Analytics, which Adobe retired at the end of 2023.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/c-panels/panels.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-analysis-visualizations.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/attribution/models.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2023.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-real-time-reporting/realtime.md
order: 1
---

Analysis Workspace is where almost all reporting in Adobe Analytics happens. A **project** is a canvas of **panels**; each panel holds **visualizations**, and each visualization is built by dragging **components** (dimensions, metrics, segments, date ranges) from the left rail. Nothing is precomputed as a fixed report: every table is a query.

## The pieces

| Piece | What it is |
|---|---|
| Freeform table | The core visualization. Dimensions in rows, metrics in columns, segments anywhere. Break any row down by another dimension |
| Freeform panel | The default panel, with its own report suite and date range |
| Attribution panel | Compares attribution models for a metric across a dimension: last, first and same touch, linear, U-shaped, J-shaped, inverse J, time decay, participation, custom and algorithmic |
| Segment comparison | Finds statistically different dimensions and metrics between two segments |
| Quick insights, Blank, Next or previous item, Page summary | Guided or simple panels |
| Fallout, Flow, Cohort table | Funnels, paths and retention |
| Journey canvas | Multi-step journeys with fallout between nodes |
| Line, bar, area, map, Venn, scatter and other charts | Visualizations fed by a table |

Projects can be shared with users and groups, scheduled as PDF or CSV, and curated so recipients only see selected components. Annotations mark dates such as a release or outage on every chart in the suite.

## Things that trip people up

- **Report suite per panel.** A project can mix report suites, one per panel. Segments and calculated metrics travel across suites, but a component built on `eVar5` in one suite reads whatever `eVar5` means in the other.
- **Totals are not sums.** Visits and visitors are deduplicated, so a column total can be smaller than the sum of its rows.
- **Persistence shows up as Unspecified.** An eVar row labeled "Unspecified" is events that happened with no value alive, not a data error.
- **Attribution is chosen per column.** Changing a metric's attribution model in the column settings changes the numbers without touching data. Check the model before comparing two projects.
- **Hit-level segments on eVars.** They match every hit where the value persisted, not just where it was set. See [segments](doc:adobe-analytics/use/segments).
- **Real-time is separate.** Real-time reports are limited to three configured reports per report suite, set up by an admin, and are not available in virtual report suites.

## What replaced what

| Old tool | Now |
|---|---|
| Reports & Analytics (the SiteCatalyst interface) | Retired December 31, 2023. Its Publishing Lists ended January 17, 2024 |
| Ad Hoc Analysis (formerly Discover) | Retired March 1, 2021 |
| Data Workbench | Retired December 31, 2023 |
| Legacy Report Builder (Excel add-in) | Retired June 2026; replaced by the new Report Builder for Excel |

Adobe's AI assistant, Coworker, can now query Analytics data in natural language and open its charts as Workspace projects. It is part of Adobe CX Enterprise rather than Workspace itself.
