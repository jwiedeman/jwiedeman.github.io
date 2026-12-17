---
title: History
summary: From Omniture SiteCatalyst in Utah to Adobe Analytics inside Adobe CX Enterprise, with the renames, code generations and retirements you still meet in old implementations.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/Omniture
  - https://www.sec.gov/Archives/edgar/data/0001357525/000110465909060040/a09-26394_13ex99da5e.htm
  - https://blog.adobe.com/en/publish/2013/07/12/sneak-peek-at-sitecatalysts-ui-update
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/appmeasurement-updates.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/migrate-from-hcode.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/mobile-device-sdk.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/import/data-sources/full-processing-eol.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2021.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2023.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/2024.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/classifications/classifications-overview.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/tags/home.md
  - https://martech.org/adobe-rebrands-experience-cloud-as-cx-enterprise-goes-all-in-on-ai-agents/
order: 1
---

Adobe Analytics is the same product line as Omniture SiteCatalyst, renamed and rebuilt in stages. Much of its vocabulary (report suites, props, eVars, the `s` object, `2o7.net` domains) dates from the Omniture years.

## Timeline

| Date | Event |
|---|---|
| 1996 | Omniture founded in Utah by Josh James and John Pestana, growing out of an earlier stats service, SuperStats. Its web analytics product is SiteCatalyst |
| 2006 | Omniture lists on NASDAQ as OMTR |
| 2007 | Omniture buys Touch Clarity, Offermatica and Visual Sciences (formerly WebSideStory) |
| September 15, 2009 | Adobe agrees to buy Omniture for $21.50 a share, about $1.8 billion |
| October 23, 2009 | The acquisition completes; Omniture becomes an Adobe business unit |
| 2012 | Adobe Marketing Cloud launches and the Omniture brand is retired |
| May 2013 | AppMeasurement for JavaScript 1.0 replaces the older "H code" (`s_code.js`) |
| 2013 | SiteCatalyst stops being a product name. Adobe Analytics becomes the product; SiteCatalyst's interface is renamed Reports & Analytics, Discover becomes Ad Hoc Analysis, Genesis becomes Data Connectors |
| Later 2010s | Marketing Cloud becomes Experience Cloud. Dynamic Tag Management is replaced by Launch, later renamed Tags in Adobe Experience Platform. Analysis Workspace becomes the main interface |
| March 1, 2021 | Ad Hoc Analysis retired |
| August 31, 2021 | Support ends for the version 4 Mobile SDKs (Mobile Services) |
| January 31, 2022 | Full-processing Data Sources deactivated |
| December 31, 2023 | Reports & Analytics and Data Workbench retired; Publishing Lists follow on January 17, 2024 |
| April 2026 | Adobe renames Experience Cloud to **Adobe CX Enterprise** at Adobe Summit |
| June 2026 | Legacy Report Builder add-in retired |
| August 31, 2026 | Analytics 1.4 API and WSSE authentication shut down |
| After August 31, 2026 | Legacy classification importer due for deprecation; rule builder follows after February 28, 2027 |

Exact dates for the Experience Cloud and Launch renames are not given in the sources used here.

## Code generations you may find

| Generation | Recognize it by | Status |
|---|---|---|
| H code | A library usually named `s_code.js`, `dynamicAccountSelection` settings | Adobe urges migration. Events above 80 need H22 or later |
| AppMeasurement | `AppMeasurement.js`, `s_gi()`, `s.t()` | Current; latest [[fact:adobe-analytics#appmeasurement_version]] |
| DTM | `assets.adobedtm.com/…/satelliteLib-….js`, `_satellite` | Replaced by Tags |
| Tags (Launch) | `assets.adobedtm.com/…/launch-….min.js`, `_satellite` | Current tag manager |
| Web SDK | `alloy.js`, `alloy("sendEvent")`, `/ee/` requests | Adobe's recommended path |

H code page variables still work in AppMeasurement, which is why many sites carry page code older than their library. Collection domains also tell the age: `2o7.net` and `omtrdc.net` are older Adobe-owned collection domains, and `data.adobedc.net` is the current one.

## Why the old names matter

Support articles, consultants and contracts still say SiteCatalyst, Omniture, Discover, DTM and Launch. Admin screens kept older names too: the Tags product appears as "Experience Platform Launch" in Admin Console. When you inherit an implementation, dating its code with the table above tells you which pages of this book apply.
