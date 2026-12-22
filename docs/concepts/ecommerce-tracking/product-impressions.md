---
title: "Product impressions"
group: "Browsing"
order: 2
summary: "How to record which products were shown in a list, what counts as shown, and why loaded and seen give different click rates."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "When a user is presented with a list of results, send a view_item_list event including an items array parameter containing the displayed items."
      - "Once a user selects an item from the list, send the select_item event"
      - "The items array can include up to 200"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/collection_viewed
    quotes:
      - "event logs an instance where a customer visited a product collection index page"
  - url: https://developers.google.com/tag-platform/gtagjs/reference/shopify-event-parameters
    quotes:
      - "The view_item_list event logs an instance where a customer visited a product collection index page."
  - url: https://mediaratingcouncil.org/sites/default/files/Standards/081815%20Viewable%20Ad%20Impression%20Guideline_v2.0_Final.pdf
    quotes:
      - "Greater than or equal to 50% of the pixels in the advertisement were on an in-focus browser tab"
      - "The time the pixel requirement is met was greater than or equal to one continuous second"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
    quotes:
      - "If you only want to detect when visibility passes the 50% mark, you can use a value of 0.5."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "This metric counts the quantity of items in view_item_list events."
      - "This metric counts the occurrence of the view_item_list event."
      - "The number of users who selected a list(s) divided by the number of users who viewed the same list(s)."
      - "This dimension is populated in tagging by the index parameter in the items array."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "If not set, event-level item_list_id is used, if present."
---

A product impression says that a product appeared in a list: a category, search results or a "you may also like" row. In GA4 it is a `view_item_list` event holding the displayed items, followed by `select_item` when someone picks one.[^1] The fields of each item are in the [product data layer](doc:concepts/ecommerce-tracking/product-data-layer).

## Decide what "shown" means

The usual setup fires once when the page loads and lists every product on it, including rows nobody scrolls to. Shopify's `collection_viewed` event records a visit to a collection page, not what was seen there.[^2] The `view_item_list` event from the Google & YouTube app is described the same way.[^3]

That is good enough to compare whole lists. It is misleading for comparing positions, because products near the bottom get impressions they never earned and their click rate looks worse than it is.

The alternative is to count a product only once it is on screen. You have to choose the threshold yourself. The Media Rating Council's rule for desktop display ads is a ready-made definition: at least 50% of the pixels in view for one continuous second.[^4] Write down which definition you use. Switching from one to the other changes every rate, so old and new figures cannot be compared.

## Count products as they come into view

The browser's Intersection Observer calls your code when an element passes a chosen share of visibility, such as 0.5.[^5] This sample waits a second, counts each product once per page and sends them in groups. We ran its logic against simulated scrolling, not on a live shop.

```html
<div data-item-id="TOTE-01" data-item-name="Canvas tote" data-index="1">...</div>
```

```javascript
const list = { item_list_id: 'bags', item_list_name: 'Bags' };
const seen = new Set();
const timers = new Map();
let waiting = [];

function send() {
  while (waiting.length) {
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
      event: 'view_item_list',
      ecommerce: { ...list, items: waiting.splice(0, 50) }
    });
  }
}

const observer = new IntersectionObserver((entries) => {
  for (const { target, intersectionRatio } of entries) {
    clearTimeout(timers.get(target));
    if (intersectionRatio < 0.5) continue;
    timers.set(target, setTimeout(() => {
      observer.unobserve(target);
      const { itemId, itemName, index } = target.dataset;
      if (seen.has(itemId)) return;
      seen.add(itemId);
      waiting.push({ item_id: itemId, item_name: itemName, index: Number(index), quantity: 1 });
    }, 1000));
  }
}, { threshold: 0.5 });

document.querySelectorAll('[data-item-id]').forEach((el) => observer.observe(el));
setInterval(send, 3000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') send();
});
```

Call `observer.observe()` on new cards when "load more" or infinite scroll adds them. If the site swaps lists without a page load, clear `seen` and update `list`.

## Traps in the numbers

- **Quantity inflates views.** GA4's **Items viewed in list** adds up the `quantity` of the items.[^6] Always send 1, never the stock level or pack size.
- **Grouping inflates list views.** **Item-list view events** counts how often the event occurred.[^6] The sample above sends several per page, so use the item count or the click-through rate instead. That rate is users who selected from a list divided by users who viewed it.[^6]
- **Position needs `index`.** GA4 fills its list position dimension from that field.[^6] Count from the start of the whole list, not from the start of each page or batch.
- **Several lists on one page.** An `item_list_id` on the event applies to every item that has none of its own.[^7] Send one event per list, or put the ID on each item.
- **Long lists.** One event holds up to 200 items.[^1]

Use a short, fixed set of list names, such as "Search results" and "Related products". A name that includes the search term creates a new list for each query.
