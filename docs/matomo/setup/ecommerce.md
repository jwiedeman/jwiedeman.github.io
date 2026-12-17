---
title: Ecommerce
summary: Turn on Ecommerce for the website, then send product views, the full cart on every change, and each order once with a unique order ID; Matomo rejects a second order with the same ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/reports/advanced-manually-tracking-ecommerce-actions-in-matomo/
  - https://developer.matomo.org/api-reference/tracking-api
  - https://github.com/matomo-org/matomo/blob/6.x-dev/core/Tracker/GoalManager.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/core/Db/Schema/Mysql.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
order: 4
---

Matomo's ecommerce reports cover products, categories, orders, revenue and abandoned carts. They exist only for websites with **Ecommerce** switched on in [[fact:matomo#websites_path]]. Shop platforms such as WooCommerce, Magento and Shopify have Matomo integrations that send the calls below for you; check that yours does before writing code.

## Product and category views (optional)

On a product page, call `setEcommerceView` before `trackPageView`. The view is attached to that page view.

```js
_paq.push(['setEcommerceView', 'SKU-123', 'Blue running shoe', ['Shoes', 'Running'], 89.00]);
_paq.push(['trackPageView']);
```

On a category page, pass `false` for SKU and name and give only the category. A category can be a string or an array of up to five.

With Tag Manager, a product view in a Custom HTML tag and a separate pageview tag can record two page views. Matomo suggests either excluding product pages from the pageview tag or delaying the pageview tag so the product data is attached first.

## Cart updates (optional, needed for abandoned carts)

Matomo has no "add one item" or "remove one item" call. Each time the cart changes, send every item still in it, then the cart total:

```js
_paq.push(['clearEcommerceCart']);
_paq.push(['addEcommerceItem', 'SKU-123', 'Blue running shoe', 'Shoes', 89.00, 1]);
_paq.push(['addEcommerceItem', 'SKU-456', 'Socks', 'Accessories', 9.50, 2]);
_paq.push(['trackEcommerceCartUpdate', 108.00]);
```

Items missing from an update are treated as removed. A cart that was updated but never ordered in the visit appears as abandoned.

## Orders (required)

On the confirmation page, add every item and then the order:

```js
_paq.push(['addEcommerceItem', 'SKU-123', 'Blue running shoe', 'Shoes', 89.00, 1]);
_paq.push(['trackEcommerceOrder', 'A-1001', 98.00, 89.00, 4.00, 5.00, 0]);
```

The arguments are order ID, grand total, subtotal, tax, shipping and discount; only the first two are required. Send amounts in the currency set for the website.

These samples follow Matomo's documented method signatures; they were not run against a live Matomo.

## Stop duplicate orders

The database has a unique key on website plus order ID, so a second order with an ID already recorded for that website is refused and logged as an error. A reload of the confirmation page therefore cannot double your revenue, provided you always send your real order ID. Sending a random or empty ID removes that protection.

## Orders the tag missed

Orders whose buyers block the tracker, refuse consent or never reach the confirmation page are not recorded. Send them from the server with the [Tracking HTTP API](doc:matomo/setup/server-side) instead, using `idgoal=0`, `ec_id`, `revenue` and `ec_items`, and the visitor ID from the `_pk_id` cookie if you have it so the order joins the visit. Sending from the server and the browser for the same order is safe because of the unique key above, but the first one to arrive wins.

## Privacy

Order IDs can identify a person when combined with your shop's records. Matomo can anonymize them under [[fact:matomo#anonymize_path]], and its [CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france) switches ecommerce to a restricted mode that does this for you.
