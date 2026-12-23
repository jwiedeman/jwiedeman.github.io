---
title: Data layer
summary: Have the site publish page, product and order data in a JavaScript data layer, preferably Adobe Client Data Layer, and read Analytics variables from it instead of from the page markup.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/data-layer.md
    quotes:
      - 'A data layer is a JavaScript structure on your site that exposes the data your Analytics implementation collects'
      - 'you can redesign your site without breaking data collection'
      - '(ACDL) for new or restructured implementations'
      - 'ACDL is an open-source JavaScript library'
      - 'Listeners also run for events that were pushed before they were added.'
      - 'which stores data in a global `digitalData` object'
      - 'Your implementation must read the object after site code finishes populating it'
      - 'The most important thing is that your organization aligns on one specification that meets its needs.'
      - 'ACDL merges every push into a single object called the computed state'
      - 'Trigger rules with the **Data layer push** event'
      - 'create **Data layer computed state** data elements'
      - 'Listen for data layer events with `addEventListener()`'
      - 'read values inside an event listener'
      - 'to see the computed state, or `adobeDataLayer.getState("page.name")` to see a single value'
      - 'so that values from one hit don''t persist to the next'
  - url: https://www.w3.org/2013/12/ceddl-201312.pdf
    quotes:
      - 'Revision Date: December 10, 2013 Community Group Final Report'
      - 'digitalData.page.pageInfo = {'
      - 'It is not a W3C Standard nor is it on the W3C Standards Track'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
    quotes:
      - 'set price to the total and not the individual product price'
order: 9
---

A data layer is a JavaScript structure that the site's developers fill with facts about the page: its name, section, products, order ID. The analytics implementation reads from it instead of from the page's HTML, so a redesign does not break tracking.[^1] An implementation that scrapes headings and CSS classes has no such protection.

## Choose a format

Adobe compares its own format with older object-based ones such as CEDDL:[^1]

| | Adobe Client Data Layer (ACDL) | CEDDL or your own object |
|---|---|---|
| Global name | `window.adobeDataLayer` (an array) | `window.digitalData` for CEDDL |
| Site writes | `adobeDataLayer.push({ page: { name: "Home" } })` | `digitalData.page.pageInfo.pageName = "Home"` |
| Implementation reads | `adobeDataLayer.getState("page.name")` | `digitalData.page.pageInfo.pageName` |
| Knowing data is ready | Site pushes an event such as `{ event: "page view" }`; listeners also fire for events pushed before they were added | You must make sure the object is complete before reading it |

Adobe recommends ACDL for new work. It is an open-source library that merges every push into one "computed state".[^1] CEDDL is a W3C community group report from December 2013, not a W3C standard.[^2] Either works if every team agrees on the structure and it is written down next to the [solution design](doc:adobe-analytics/setup/plan).

## Example with ACDL

The site pushes data and an event name. Here `price` is the total for the line, because that is what Analytics expects:[^3]

```js
window.adobeDataLayer = window.adobeDataLayer || [];
window.adobeDataLayer.push({
  event: "purchase",
  transaction: { id: "ORDER12345" },
  products: [ { name: "SKU-1001", quantity: 2, price: 59.98 } ]
});
```

An AppMeasurement implementation listens for the event and reads the state:[^1]

```js
window.adobeDataLayer = window.adobeDataLayer || [];
window.adobeDataLayer.push(function (dl) {
  dl.addEventListener("purchase", function () {
    var items = dl.getState("products") || [];
    s.events = "purchase";
    s.purchaseID = dl.getState("transaction.id");
    s.products = items.map(function (p) {
      return ";" + p.name + ";" + p.quantity + ";" + p.price;
    }).join(",");
    s.t();
  });
});
```

Adapted from Adobe's examples and not run here. The listener is registered by pushing a function, so it works whether ACDL has loaded yet or not. If the page sends more than one hit, call `s.clearVars()` between them so that values do not carry over.[^1]

## Reading it with each method

Adobe documents one route per implementation method:[^1]

- **Web SDK tag extension**: trigger rules on the ACDL extension's **Data layer push** event, map values to XDM or the `data` object with **Update variable**, then **Send event**.
- **Analytics extension**: trigger rules on **Data layer push**, create **Data layer computed state** data elements, assign them in **Set Variables**, then **Send Beacon**.
- **Web SDK by hand**: `addEventListener()` on the data layer, then `alloy("sendEvent", …)`.

## Check it

In the browser console, `adobeDataLayer.getState()` shows the whole computed state and `adobeDataLayer.getState("page.name")` one value.[^1] Do this on every page template before blaming Analytics for a missing value.
