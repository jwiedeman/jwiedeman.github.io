---
title: Customer Journey Analytics
summary: How Customer Journey Analytics, Adobe's newer product on Experience Platform, differs from Adobe Analytics and what carries over if you move.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/terminology.md
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-to-cja.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/data-var-mapping.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
order: 6
---

Customer Journey Analytics (CJA) is a separate Adobe product with its own license, not a new version of Adobe Analytics. Both are sold today, and Adobe has announced no end date for Adobe Analytics. CJA is where Adobe puts most new analytics features, and the [implementation choices](doc:adobe-analytics/setup/install) you make now decide how hard a move would be.

## The main differences

| | Adobe Analytics | Customer Journey Analytics |
|---|---|---|
| Data store | Report suites, Adobe's own processing | Datasets in Adobe Experience Platform |
| Data model | Fixed variables: 75 props, 250 eVars, 1,000 events | Any XDM schema; unlimited dimensions and metrics, including numbers, objects and arrays |
| When settings apply | At collection: eVar persistence, marketing channels, processing rules | At report time, in **data views**, so changes apply to all past data |
| Fixing data | Mostly impossible after processing | **Derived fields** transform data at report time |
| Unique values | Low-Traffic after 2 million a month | No cardinality limit |
| People | Counts browsers and devices | Stitches devices and channels into people with a shared ID |
| Data from elsewhere | Data Sources, classifications | Any dataset: CRM, call center, point of sale, combined in one connection |
| Terms | Visitors, visits, hits, segments | People, sessions, events; segments were once called filters |
| Privacy | | Adds HIPAA readiness and customer-managed keys |
| SQL | None | Through Experience Platform's Data Distiller option |

Report-time processing is the biggest change. In Adobe Analytics, an eVar's expiration is a collection setting; in CJA it is a component setting you can change and compare freely. The same goes for marketing channels, which become derived fields.

## Getting data in

- **Analytics source connector**: copies report suite data into Experience Platform. Quick, and keeps history, but brings props and eVars along as they are.
- **Web SDK to Experience Platform**: the long-term route. A Web SDK implementation can feed Adobe Analytics and CJA at once from the same events.
- **Other sources**: batch files, streaming APIs, and connectors.

If CJA is likely, Adobe recommends a Web SDK implementation with your own XDM schema instead of the Analytics field group, which carries prop and eVar numbers that mean nothing in CJA.

## What carries over

Workspace projects, segments and calculated metrics can be migrated with Adobe's tools; calculated metrics do not appear in CJA on their own. Merchandising eVars become binding dimensions, list variables become arrays, and virtual report suites become data views. Adobe's Coworker assistant can now migrate a project and map its components.

Before migrating several report suites, align their variables. If `eVar1` is the page in one suite and an internal campaign in another, both land in the same field. Data Prep can remap them, but it is easier to fix the design first.
