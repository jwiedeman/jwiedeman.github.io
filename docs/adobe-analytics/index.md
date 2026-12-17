---
title: Adobe Analytics
summary: Adobe's contract-priced analytics for large sites and apps, which collects hits into report suites through the props, eVars and events you configure and reports on them in Analysis Workspace.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/data-retention.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/vrs/vrs-about.md
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
  - https://martech.org/adobe-rebrands-experience-cloud-as-cx-enterprise-goes-all-in-on-ai-agents/
---

Adobe Analytics is the analytics product that began as Omniture SiteCatalyst. It is sold to large organizations by annual contract, has no free tier and no published price, and is billed mainly on server calls: each hit sent to a report suite is one, and copying a hit to a second suite is a separately billed "secondary" call. Adobe now presents it as part of Adobe CX Enterprise, the April 2026 name for what was Experience Cloud.

## How it works

1. An administrator creates a **report suite**, the container that holds one dataset and its settings. Its ID (the RSID) looks like `examplersid`.
2. The administrator decides what each custom variable means: up to [[fact:adobe-analytics#max_props]] **props**, [[fact:adobe-analytics#max_evars]] **eVars** and [[fact:adobe-analytics#max_events]] custom **events**, depending on contract. This mapping is written down in a solution design document.
3. A library on the site or app sends each page view or interaction as a **hit**. The library is the Web SDK (`alloy.js`), AppMeasurement (`AppMeasurement.js`, which creates the `s` object), or a mobile SDK.
4. Adobe processes each hit in a fixed order: bot rules, processing rules, VISTA rules, then visit and visitor logic, where eVar values persist and are credited to later events.
5. Reports are complete about two hours later. People analyze them in Analysis Workspace, or export raw data through data feeds, Data Warehouse and the APIs.

What makes it different from most tools is step 4. Persistence and attribution are decided when the hit is processed, by settings in the report suite. If an eVar was set to expire after one visit last year, last year's data stays that way.

## Words you will meet

| Word | Meaning |
|---|---|
| Report suite | One dataset with its own variables and settings. Virtual report suites are filtered views of one |
| Hit, server call | One request to Adobe; the billing unit |
| Prop | Traffic variable. Counts where it was set; does not persist |
| eVar | Conversion variable. Persists for a set time and takes credit for later events |
| Event | A metric: a standard one such as `purchase`, or `event1` to `event1000` |
| Products string | The `s.products` value that carries product, quantity, price and per-product values |
| ECID | Experience Cloud ID, the visitor ID shared across Adobe products |
| Data element, rule | Parts of Adobe's tag manager (Tags, formerly Launch), used by most implementations |

## Who it suits

- Large sites and apps with an analytics team. The model rewards someone who designs variables carefully and maintains them.
- Organizations already buying Adobe Target, Adobe Experience Manager or other Adobe products, which share the visitor ID and segments.
- Teams who need raw hit-level exports. [Data feeds](doc:adobe-analytics/use/data-feeds) deliver every hit with its processed values.

## When to use something else

- **No analyst to run it.** Nothing useful happens until someone designs props, eVars and events, configures each one, and keeps the design document current.
- **Cost.** Contracts are priced for enterprises. Small and mid-sized sites get most of the same answers from cheaper tools.
- **New implementations aiming at Customer Journey Analytics.** Adobe's newer product reads data from Adobe Experience Platform and removes the limits on variables and unique values. See [how it differs](doc:adobe-analytics/use/customer-journey-analytics).
- **You need to fix data after the fact.** Processing is mostly permanent. Classifications and virtual report suites change how data is viewed, but a wrong eVar setting cannot be reapplied to old data.
- **Very high-cardinality dimensions.** After [[fact:adobe-analytics#unique_threshold]], new values are grouped as "Low-Traffic".

## Where to start

Read [plan the implementation](doc:adobe-analytics/setup/plan), choose a library in [install](doc:adobe-analytics/setup/install), then learn [props and eVars](doc:adobe-analytics/setup/props-and-evars). If you inherited an implementation, start with [debugging](doc:adobe-analytics/troubleshoot/debugging) and the [history](doc:adobe-analytics/history/timeline), which explains the old names you will find in the code.
