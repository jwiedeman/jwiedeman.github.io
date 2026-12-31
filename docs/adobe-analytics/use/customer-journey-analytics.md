---
title: Customer Journey Analytics
summary: Adobe Customer Journey Analytics (CJA) reports on data from any channel in Experience Platform. How it differs from Adobe Analytics, what you lose, and what carries over in a move.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
    quotes:
      - "Customer Journey Analytics dimensions are unlimited; values can be numeric, text, objects, lists, or mixtures of all."
      - "There are no [cardinality limits on a dimension]"
      - "it is possible to see a [!UICONTROL Uniques Exceeded] label"
      - "these transformations apply retroactively to all reporting"
      - "Customer Journey Analytics relies exclusively on report time processing."
      - "Customer Journey Analytics is combined with Experience Platform's ability to hold all kinds of data schemas and types"
      - "Dimensions set within Data Views are limited to a 90-day max persistence and do not support unlimited persistence."
      - "In Adobe Analytics, this capability is limited to a single report suite and the use of a device graph."
      - "Using the Data Distiller option"
      - "Customer Journey Analytics is HIPAA ready"
      - "Full support through [binding dimensions and binding metrics]"
      - "Analytics does not support any kind of SQL access to its data."
      - "Adobe Analytics is not HIPAA ready."
      - "Visitors = People, Visits = Sessions, Hits = Events"
      - "The Segment Comparison and Analytics for Target (A4T) panels are not supported."
      - "hourly alerts are not available"
      - "Post-process data columns are not available because post columns are computed at query time."
      - "Any existing calculated metric in the traditional Analysis Workspace is not ported to Customer Journey Analytics."
      - "are the Customer Journey Analytics equivalent of report suites in Adobe Analytics"
      - "Lookup Datasets are the equivalent of classifications in Adobe Analytics."
      - "supports unlimited string arrays which can be used similarly to listVars"
      - "Cross-channel analysis allows you to combine and run reports seamlessly on multiple datasets from different channels, based on a common identifier (person ID)."
  - url: https://business.adobe.com/products/adobe-analytics/pricing.html
    quotes:
      - "The classic, industry-leading solution for deep insights into your website and mobile app performance."
      - "Get pricing | Get pricing Adobe Customer Journey Analytics"
      - "Get pricing | Get pricing Adobe Analytics"
  - url: https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-to-cja.md
    quotes:
      - "This connector maps your Adobe Analytics variables directly to an XDM schema and dataset in Experience Platform"
      - "these variables mix into a single eVar1 dimension, leading to potentially confusing and inaccurate reporting"
      - "Adobe Analytics segments and calculated metrics are not compatible with Customer Journey Analytics."
      - "Traditional Adobe Analytics Marketing Channel settings do not perform the same in Customer Journey Analytics."
      - "It allows you to reference a variable by its mapped value"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
    quotes:
      - "Adobe advises against using the Adobe Analytics schema field group."
      - "This strategy does not lock you in to a schema of props and eVars"
      - "allows you to send data destined to multiple products to a centralized location"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md
    quotes:
      - "Use of these fields is recommended if you intend to move to Customer Journey Analytics in the future."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/component-migration/component-migration.md
    quotes:
      - "You can select up to 20 projects to migrate at one time."
      - "These mappings can be updated when migrating future projects."
      - "any previous mappings cannot be updated"
      - "Any dimensions or metrics that you map apply to this project and to all future projects across your entire IMS org"
      - "If you used the WebSDK to ingest data into Adobe Experience Platform, dimensions and metrics cannot be automatically mapped."
      - "Segments are also migrated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
    quotes:
      - "You can now use Coworker to migrate Adobe Analytics projects and their associated components to Customer Journey Analytics."
  - url: https://helpx.adobe.com/legal/product-descriptions/adobe-analytics.html
    quotes:
      - "is only available for licensing one time during the migration period from Adobe Analytics to Customer Journey Analytics and cannot be renewed"
order: 6
---

Adobe Customer Journey Analytics (CJA) is an analytics product that reports on any kind of data held in Adobe Experience Platform, not only web and app data.[^1] It is a separate product, not a new version of Adobe Analytics. Adobe sells both and prices them separately.[^2] The [implementation choices](doc:adobe-analytics/setup/install) you make now decide how hard a move would be.

CJA uses the same style of reporting, Analysis Workspace, on a different foundation: nothing is fixed when data arrives, and every setting applies when a report runs. Adobe lists what changed in its [release notes](https://experienceleague.adobe.com/en/docs/analytics-platform/using/releases/latest).

## The main differences

Both columns come from Adobe's own comparison.[^1]

| | Adobe Analytics | Customer Journey Analytics |
|---|---|---|
| Data store | Report suites | Datasets in Adobe Experience Platform, seen through **data views** |
| Dimensions | [[fact:adobe-analytics#max_props]] props and [[fact:adobe-analytics#max_evars]] eVars | Unlimited: numbers, text, objects or lists |
| When settings apply | Mostly as the hit is processed | Always when the report runs |
| Fixing data | Mostly permanent | **Derived fields** correct it in reports, past data included |
| Unique values | Low-Traffic grouping | No limit per dimension, though "Uniques Exceeded" can still appear |
| People | Devices joined only by Cross-Device Analytics, within one report suite | Stitched across channels with a shared person ID |
| Terms | Visitors, visits, hits | People, sessions, events |
| HIPAA | Not ready | Ready |
| SQL | None | Through the Data Distiller option |

Report-time processing is the biggest change. In Adobe Analytics an eVar's expiration is a collection setting; in CJA it is a setting in the data view that you can change at any time.

## What you lose

- Persistence is capped at 90 days. An eVar that never expires, or lasts a year, has no equivalent.[^1]
- The Segment Comparison and Analytics for Target panels are not supported, and alerts cannot run hourly.[^1]
- Raw exports have no processed (`post_`) columns, because those values exist only when a report runs.[^1] Anything that reads those columns from [data feeds](doc:adobe-analytics/use/data-feeds) has to be redesigned.

## Getting data in

- **Analytics source connector**: copies report suite data into Experience Platform, props and eVars included.[^3] It is the shortest route.
- **Web SDK**: one implementation can send data to several Adobe products.[^4] If you expect to move, Adobe advises against its ready-made Analytics field group, which locks you into props and eVars. Use your own XDM schema,[^4] or send the `data` object and map it later.[^5]

Align your report suites first. If `eVar1` is the page in one and an internal campaign in another, both land in the same field. Data Prep can remap them.[^3]

## What carries over

Segments and calculated metrics are not compatible as they stand,[^3] but Adobe's migration tool re-creates projects with their components:[^6]

- It takes up to 20 projects at a time.
- Your choices in mapping dimensions and metrics apply to every later project in the whole organization, so agree on them first. The page says in one place that they can be updated later and in another that they cannot.
- With Web SDK data, nothing is mapped automatically.

Since October 2026, Adobe's Coworker assistant can do the same job.[^7]

| Adobe Analytics | Becomes[^1] |
|---|---|
| Report suite, virtual report suite | Data view |
| Classification | Lookup dataset |
| List variable | String array |
| Merchandising eVar | Binding dimension |
| Marketing channel rules | Derived field, for Web SDK data |

Marketing channels do not behave the same after a move,[^3] so compare them side by side before you switch reports over. Adobe sells a transitional license, Adobe Analytics - Evolution, for the period when you need both. It can be bought once and not renewed.[^8]
