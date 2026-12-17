---
title: Data layer
summary: Have the site publish page, product and order data in a JavaScript data layer, preferably Adobe Client Data Layer, and read Analytics variables from it instead of from the page markup.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/data-layer.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/products.md
  - https://www.w3.org/2013/12/ceddl-201312.pdf
order: 9
---

A data layer is a JavaScript object the site's developers fill with facts about the page: its name, section, products, order ID. The analytics implementation reads from it. When the site is redesigned, the data layer stays the same and tracking keeps working; an implementation that scrapes headings and CSS classes breaks.

## Choose a format

| | Adobe Client Data Layer (ACDL) | CEDDL or your own object |
|---|---|---|
| Global name | `window.adobeDataLayer` (an array) | Usually `window.digitalData` |
| Site writes | `adobeDataLayer.push({ page: { name: "Home" } })` | `digitalData.page.pageInfo.pageName = "Home"` |
| Implementation reads | `adobeDataLayer.getState("page.name")` | `digitalData.page.pageInfo.pageName` |
| Knowing data is ready | Site pushes an event such as `{ event: "page view" }`; listeners also fire for events pushed before they were added | You must make sure the object is complete before reading it |

Adobe recommends ACDL for new work. It is an open-source library; ACDL merges every push into one "computed state". CEDDL is the 2013 W3C community specification that most older Adobe implementations used. Either works if every team agrees on the structure and it is written down next to the [solution design](doc:adobe-analytics/setup/plan).

## Example with ACDL

The site pushes data and an event name:

```js
window.adobeDataLayer = window.adobeDataLayer || [];
window.adobeDataLayer.push({
  event: "purchase",
  transaction: { id: "ORDER12345" },
  products: [ { name: "SKU-1001", quantity: 2, price: 59.98 } ]
});
```

An AppMeasurement implementation listens for the event and reads the state:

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

Adapted from Adobe's examples and not run here. The listener is registered by pushing a function, so it works whether ACDL has loaded yet or not.

## Reading it with each method

- **Web SDK tag extension**: trigger rules on the ACDL extension's **Data layer push** event, map values to XDM or the `data` object with **Update variable**, then **Send event**.
- **Analytics extension**: trigger rules on **Data layer push**, create **Data layer computed state** data elements, assign them in **Set Variables**, then **Send Beacon**.
- **Web SDK by hand**: `addEventListener()` on the data layer, then `alloy("sendEvent", …)`.

## Check it

In the browser console, `adobeDataLayer.getState()` shows the whole computed state and `adobeDataLayer.getState("page.name")` one value. Do this on every page template before blaming Analytics for a missing value.
