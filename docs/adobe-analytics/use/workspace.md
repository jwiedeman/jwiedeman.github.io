---
title: Analysis Workspace
summary: Analysis Workspace is where reports are built from panels, tables and charts, and it replaced Reports & Analytics, which Adobe retired in January 2024.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/home.md
    quotes:
      - "The main area where you drag content from the left panel to build your project."
      - "You can create multiple panels, and within each panel you can create multiple visualizations."
      - "Each panel is based on a selected report suite."
      - "Send the project on a schedule as a CSV or PDF file to other recipients"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/c-panels/panels.md
    quotes:
      - "The default starting panel is the [!UICONTROL Freeform] panel"
      - "Quickly compare and visualize any number of attribution models using any dimension and conversion metric."
      - "Quickly compare two segments across all data points to find relevant differences automatically."
      - "Quickly build a freeform table and an accompanying visualization to analyze and uncover insights faster."
      - "When you switch a report suite for a panel, some of the components might not be available in that new report suite."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-analysis-visualizations.md
    quotes:
      - "The freeform table visualization is the foundation for data analysis in Workspace."
      - "A fallout visualization shows where persons left (fell out) and continued through (fell through) a predefined sequence of pages."
      - "A flow visualization shows exact customer paths through your websites and apps."
      - "A cohort table is useful for retention, churn or latency analysis."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/journey-canvas/journey-canvas.md
    quotes:
      - "It allows you to define a journey, then see how people left (fell out) or continued through (fell through) the journey."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/curate-share/share-projects.md
    quotes:
      - "Users and groups in your organization who have access to Adobe Analytics"
      - "People outside your organization"
      - "Recipients have read-only access"
      - "Users you share with can change the project date range."
      - "The ability to share a project in this way can be disabled by the Analytics administrator"
      - "If projects are saved at the same time, the last version will be kept."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/curate-share/curate.md
    quotes:
      - "Curation lets you limit the components (dimensions, metrics, segments, date ranges) before sharing a project."
      - "Product profiles are the primary mechanism governing which components a user can see."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/components/annotations/overview.md
    quotes:
      - "You can annotate a date or date range with known data issues, public holidays, campaign launches, etc."
      - "The project in which annotations are created (default) or all projects."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-table/workspace-totals.md
    quotes:
      - "Show a client-side sum of the rows in the table. This total does **not** de-duplicate metrics like sessions or persons."
      - "Show a server-side sum. This total de-duplicate metrics like sessions or persons."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/unspecified.md
    quotes:
      - "there is no value to attribute this order to. Therefore, it is automatically attributed to \"Unspecified\""
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-table/column-row-settings/column-settings.md
    quotes:
      - "Enable a non-default attribution model for the selected columns."
      - "The component's attribution retains the allocation model when a non-default attribution model is used."
      - "The component's attribution ignores the allocation model when a non-default attribution model is used."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/c-real-time-reporting/realtime.md
    quotes:
      - "Create up to 3 real-time reports per report suite"
      - "The real-time data reported is less than two minutes latent"
      - "Keep in mind that eVars (conversion metrics) are not supported, since there is no concept of persistence."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
    quotes:
      - "Offers real-time or \"Current Data\" reporting| No | Yes"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
    quotes:
      - "Effective **January 17, 2024**, Adobe discontinued [!DNL Reports & Analytics] and its accompanying reports and features."
      - "[!UICONTROL Publishing Lists] reached end-of-life on **January 17, 2024**"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2021.md
    quotes:
      - "[!UICONTROL Ad Hoc Analysis] reached its end-of-life date on March 1, 2021."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2023.md
    quotes:
      - "Adobe intends to end-of-life Data Workbench effective **December 31, 2023**."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
    quotes:
      - "The legacy Report Builder add-in was retired in June 2026."
      - "Coworker Chat accesses data from your Adobe Analytics report suites"
      - "you can now open it in a new Analysis Workspace project"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/analyze/analysis-workspace/visualizations/freeform-table/freeform-table.md
    quotes:
      - "into rows and columns to create a custom table for your analysis"
      - "You can break down rows by additional components."
      - "Each dimension row can show up to 400 rows, before pagination occurs."
  - url: https://blog.adobe.com/en/publish/2013/07/12/sneak-peek-at-sitecatalysts-ui-update
    quotes:
      - "the SiteCatalyst name is replaced by its new capability name: Reports & Analytics"
      - "Discover = Ad hoc analysis"
order: 1
---

Analysis Workspace is the main reporting interface of Adobe Analytics. A **project** is a canvas of **panels**. Each panel has its own report suite and holds **visualizations**, which you build by dragging in **components**: dimensions, metrics, segments and date ranges.[^1]

## The pieces

| Piece | What it does |
|---|---|
| Freeform table | The basis of most work: dimensions in rows, metrics in columns, any row broken down further. Shows up to 400 rows a page[^17] |
| Freeform panel | The default starting panel[^2] |
| Quick insights panel | Builds a table and chart for you, a good start for new users[^2] |
| Attribution panel | Compares attribution models for one metric and dimension[^2] |
| Segment comparison panel | Finds the differences between two segments[^2] |
| Fallout, Flow, Cohort table | Funnels, paths and retention[^3] |
| Journey canvas | Journeys with several paths, and where people drop out[^4] |

## Share a project

You can share with Analytics users and groups, or give people without Analytics, even outside the company, a read-only view. They can still change its date range, and an administrator can turn this kind of sharing off.[^5] A schedule can send it as CSV or PDF.[^1] Two people should not edit at once: if both save, the last version wins.[^5]

**Curation** shortens the list of components a recipient sees. It is not security; [product profiles](doc:adobe-analytics/admin/roles) are what control access.[^6]

**Annotations** mark a date, such as a release or an outage. By default they show only in the project where they were made, so extend them to all projects when everyone should know.[^7]

## Things that trip people up

- **A panel's report suite decides what is available.** Switch it and components may stop working.[^2] Worse, a segment built on `eVar5` still runs, but reads whatever `eVar5` means in the other suite.
- **Totals can differ from the sum of the rows.** One visit can appear in several rows. In a table of fixed rows, **Show sum of current rows as the total** counts it each time; **Show grand total** counts it once.[^8]
- **"Unspecified" is usually not an error.** It collects events that happened when the eVar had no value.[^9]
- **Attribution can be set for each column.** With one dimension in the table, a non-default model in the column settings overrides the eVar's own allocation. With several dimensions, the eVar's allocation still applies.[^10] Compare the models before you compare two projects.
- **Hit-level segments on eVars match more than you expect.** See [segments](doc:adobe-analytics/use/segments).
- **Real-time is separate.** An admin can set up three real-time reports per report suite, showing data less than two minutes old. eVars do not persist in them,[^11] and virtual report suites have none.[^12]

## What replaced what

The older names in brackets come from Adobe's 2013 renaming.[^18]

| Old tool | What happened |
|---|---|
| Reports & Analytics (the SiteCatalyst interface) | Discontinued January 17, 2024, along with Publishing Lists[^13] |
| Ad Hoc Analysis (formerly Discover) | Ended March 1, 2021[^14] |
| Data Workbench | Adobe set its end for December 31, 2023[^15] |
| Legacy Report Builder for Excel | Retired June 2026, replaced by a new add-in[^16] |

Adobe's AI assistant, Coworker, can answer questions from your report suites and open its charts as Workspace projects.[^16]
