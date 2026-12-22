---
title: Adobe Analytics
summary: Adobe's contract-priced analytics for large sites and apps, which collects hits into report suites through the props, eVars and events you configure and reports on them in Analysis Workspace.
status: proven
checked: 2026-12-22
sources:
  - url: https://blog.adobe.com/en/publish/2013/07/12/sneak-peek-at-sitecatalysts-ui-update
    quotes:
      - "the SiteCatalyst name is replaced by its new capability name: Reports & Analytics"
      - "all of the analytics-related products are now being re-positioned as capabilities of the Adobe Analytics solution"
      - "Goodbye Omniture green"
  - url: https://helpx.adobe.com/legal/product-descriptions/adobe-analytics.html
    quotes:
      - "Primary Server Call, Secondary Server Call, or both"
      - "Secondary Server Call means each duplicate page view, exit link, download, custom link, or other event"
      - "Each tagged page view, exit link, campaign container request, download, custom link, or other event will be counted as one Primary Server Call."
      - "This feature is limited to 200 eVars per Report Suite."
      - "This feature is limited to 250 eVars per Report Suite."
      - "each eVar may contain up to 500,000 unique values or data elements per month"
  - url: https://business.adobe.com/products/adobe-analytics/pricing.html
    quotes:
      - "Get clarity and connect for a tailored quote."
      - "Available in flexible packages such as Select, Prime, and Ultimate to match your needs."
  - url: https://martech.org/adobe-rebrands-experience-cloud-as-cx-enterprise-goes-all-in-on-ai-agents/
    quotes:
      - "Adobe is replacing its Experience Cloud umbrella product with Adobe CX Enterprise"
      - "running April 20 to 22"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/terms.md
    quotes:
      - "An overarching container that you send data to. All reports in Adobe Analytics reference a report suite."
      - "When the same hit is sent to multiple report suites, all report suites after the first listed are secondary server calls."
      - "Stores a custom value for a single hit."
      - "Stores a custom value, and preserves the variable value until it expires."
      - "A virtual container of data that references a regular report suite and allows the refinement of data."
      - "A tracked action a user took."
      - "A raw data export that lists every hit as a row and variables as separate columns."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/prop.md
    quotes:
      - "Up to 75 props are available if your contract with Adobe supports it."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/evar.md
    quotes:
      - "Up to 250 eVars are available if your contract with Adobe supports it."
      - "Before using eVars in your implementation, make sure that you configure each eVar in report suite settings."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - "You can add up to 1,000 success events."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
    quotes:
      - "The standardized and recommended method to implement Adobe Analytics for new customers."
      - "Reference the AppMeasurement library (`AppMeasurement.js`) on each page"
      - "Reference the Web SDK library (`alloy.js`) on each page"
      - "The standardized and recommended method to implement Adobe Analytics in your mobile app."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/processing-order.md
    quotes:
      - "This page shows the order in which various Adobe Analytics features process data."
      - "For dimensions that have persistence"
      - "that value is determined at this step"
      - "Data in Adobe Analytics is mostly permanent"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - "You can typically expect to see complete data in reports 2 hours after data is collected."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/low-traffic.md
    quotes:
      - "By default, a threshold of **2,000,000 unique values** is set per dimension, per report suite, per calendar month."
  - url: https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
    quotes:
      - "Customer Journey Analytics supports unlimited unique values or dimension items that can be reported on within a single dimension."
      - "Customer Journey Analytics dimensions are unlimited"
      - "it is possible to see a [!UICONTROL Uniques Exceeded] label"
---

Adobe Analytics measures websites and apps. In 2013 Omniture SiteCatalyst and its sister products lost their own names and became parts of it.[^1] It is sold by contract, in packages called Select, Prime and Ultimate, and Adobe's pricing page asks you to request a quote instead of listing prices.[^3] The license is measured in server calls: every page view, link or other event sent to Adobe counts as one.[^2] Copying a hit to a second report suite makes a "secondary" call,[^5] which is licensed too.[^2] In April 2026 Adobe announced that the family of products around it, Experience Cloud, would become Adobe CX Enterprise.[^4]

## How it works

1. An administrator creates a **report suite**, the container that every report refers to.[^5]
2. The administrator decides what each custom variable means: up to [[fact:adobe-analytics#max_props]] **props**[^6] and [[fact:adobe-analytics#max_evars]] **eVars**, and up to [[fact:adobe-analytics#max_events]] success **events**.[^8] The contract sets the real eVar limit: Select and Prime include 200 eVars, Ultimate 250.[^2]
3. A library sends each page view or interaction as a **hit**. On websites that is the Web SDK (`alloy.js`), which Adobe recommends for new customers, or the older AppMeasurement (`AppMeasurement.js`). Apps use the Mobile SDK.[^9]
4. Adobe processes each hit in a fixed order: bot rules, processing rules, VISTA rules (in most setups), then visit and visitor logic, where eVar persistence is worked out.[^10]
5. Reports are normally complete two hours later.[^11] People analyze them in [Analysis Workspace](doc:adobe-analytics/use/workspace) or export the data.

Step 4 matters most. Persistence is decided by report suite settings as the hit is processed, and stored data is mostly permanent,[^10] so a wrong setting is expensive: correcting it does not rewrite the hits already recorded.

## Words you will meet

| Word | Meaning[^5] |
|---|---|
| Report suite | A container for data, with its own settings. A virtual report suite is a filtered view of one |
| Hit, server call | One request to Adobe. "Server call" is the billing word |
| Prop, traffic variable | Holds a value for a single hit |
| eVar, conversion variable | Holds a value until it expires, so later events can be credited to it |
| Success event | An action you chose to count |
| VISTA rule | Custom server-side logic that Adobe builds for you, usually at extra cost |

## Who it suits

It rewards an organization with someone to design the variables, configure each one and keep the documentation current, because eVars have to be set up before they are used.[^7] It also suits teams that need the raw data: [data feeds](doc:adobe-analytics/use/data-feeds) export every hit as a row.[^5]

## When to use something else

- **Nobody will run it.** The custom variables that justify an enterprise contract record nothing useful until someone designs, configures and maintains them.
- **You need unlimited dimensions or unique values.** Above a default of [[fact:adobe-analytics#unique_threshold]], new values are grouped as "Low-Traffic".[^12] Adobe's product description promises less, 500,000 per variable per month.[^2] [Customer Journey Analytics](doc:adobe-analytics/use/customer-journey-analytics), Adobe's separate product, sets neither limit, though a report can still show "Uniques Exceeded".[^13]
- **You expect to correct data afterwards.** Most stored data cannot be changed.[^10]

## Where to start

Read [plan the implementation](doc:adobe-analytics/setup/plan), choose a library in [install](doc:adobe-analytics/setup/install), then learn [props and eVars](doc:adobe-analytics/setup/props-and-evars). If you inherited an implementation, start with [debugging](doc:adobe-analytics/troubleshoot/debugging) and the [history](doc:adobe-analytics/history/timeline), which explains the old names you will find in the code.
