---
title: Ecommerce
summary: Turn on Ecommerce for the website, then send product views, the full cart on every change, and each order once with a unique order ID; Matomo rejects a second order with the same ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/reports/advanced-manually-tracking-ecommerce-actions-in-matomo/
    quotes:
      - "you will also need to make sure that you include a 'trackPageView' call"
      - 'This should be equal to false.'
      - 'or up to five unique categories as an array'
      - 'send the details for every item that remains in the cart after a user adds or removes an item'
      - 'The order total revenue including tax & shipping with any discounts subtracted.'
      - 'must be supplied as integers or floats, not as strings'
      - 'requires additional configuration to prevent duplicate pageviews'
      - 'Order Updates (Required): Record completed Ecommerce orders.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/SitesManager/lang/en.json
    quotes:
      - 'When enabled, the \"Goals\" report will have a new \"Ecommerce\" section.'
  - url: https://matomo.org/faq/how-to/integrate-matomo-and-magento-open-source/
    quotes:
      - 'it involves creating a custom Magento module to collect and send Ecommerce data to Matomo'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'This must be called before trackPageView() on the product/category page.'
      - 'Calling this method does not remove from this JavaScript object the items that were added to the cart via addEcommerceItem'
      - 'Parameters orderId and grandTotal are required.'
      - 'if (String(orderId).length && isDefined(grandTotal)) {'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/lang/en.json
    quotes:
      - 'Is Ecommerce View'
      - 'Records the current page view as an item (product) page view or an Ecommerce Category page view.'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'There are no methods to add or remove individual cart items.'
      - 'If fewer items are included in an update request, Matomo will automatically mark the missing ones as removed in the cart update.'
      - 'you must set &idgoal=0 in the request to track an ecommerce interaction'
      - 'The unique string identifier for the ecommerce order (required when tracking an ecommerce order)'
  - url: https://matomo.org/faq/reports/why-does-the-cart-show-as-abandoned-when-the-purchase-was-completed/
    quotes:
      - 'does not complete the checkout within the same session'
      - 'the abandoned cart is still recorded in the first visit, and the purchase is logged as a new visit'
      - 'Matomo may record the cart as abandoned because the purchase request was not associated with the same visit'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Db/Schema/Mysql.php
    quotes:
      - 'UNIQUE KEY unique_idsite_idorder (idsite, idorder)'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Tracker/GoalManager.php
    quotes:
      - 'Invalid non-unique idsite/idorder combination ($idSite, $idorder), conversion was not inserted.'
  - url: https://matomo.org/faq/how-to/how-do-i-configure-matomo-without-tracking-consent-for-french-visitors-cnil-exemption/
    quotes:
      - 'in some cases duplicate orders may be counted if visitors refresh the order confirmation page, as there is no way to distinguish unique orders'
      - 'When CNIL mode is active, Matomo automatically sets Ecommerce to Restricted.'
order: 4
---

Switch **Ecommerce** on for the website in [[fact:matomo#websites_path]] first; that adds an Ecommerce section to the Goals reports.[^2] Then the shop has to send the calls below. Some shop plugins do it for you, so check yours before writing code. Do not assume one exists: Matomo's own guide for Magento Open Source has you write a custom module.[^3]

Only orders are required.[^1] Product views and carts are optional.

## Product and category views (optional)

On a product page, call `setEcommerceView` before `trackPageView`.[^4] It sends nothing by itself; the page view carries it.[^1]

```js
_paq.push(['setEcommerceView', 'SKU-123', 'Blue running shoe', ['Shoes', 'Running'], 89.00]);
_paq.push(['trackPageView']);
```

On a category page, pass `false` for SKU and name and give only the category. A category can be a string or an array of up to five.[^1]

With Tag Manager, tick **Is Ecommerce View** in the Matomo Analytics pageview tag and fill in the product fields.[^5] If you use a Custom HTML tag for the product view instead, take care that it and your normal pageview tag do not both record the page.[^1]

## Cart updates (optional, needed for abandoned carts)

Matomo has no "add one item" or "remove one item" request.[^6] Each time the cart changes, send every item still in it, then the cart total:[^1]

```js
_paq.push(['clearEcommerceCart']);
_paq.push(['addEcommerceItem', 'SKU-123', 'Blue running shoe', 'Shoes', 89.00, 1]);
_paq.push(['addEcommerceItem', 'SKU-456', 'Socks', 'Accessories', 9.50, 2]);
_paq.push(['trackEcommerceCartUpdate', 108.00]);
```

Items missing from an update are treated as removed.[^6] The first line matters on pages that do not reload, because the tracker keeps earlier items in memory after a cart update.[^4]

A cart with no order in the same visit is reported as abandoned. If the buyer pauses for more than 30 minutes and then pays, you get both an abandoned cart and an order.[^7]

## Orders (required)

On the confirmation page, add every item and then the order:

```js
_paq.push(['addEcommerceItem', 'SKU-123', 'Blue running shoe', 'Shoes', 89.00, 1]);
_paq.push(['trackEcommerceOrder', 'A-1001', 98.00, 89.00, 4.00, 5.00, 0]);
```

The arguments are order ID, grand total, subtotal, tax, shipping and discount; only the first two are required.[^4] The grand total includes tax and shipping, less any discount. Send amounts as numbers: `"5.44"` in quotes is not valid.[^1]

These samples follow Matomo's documented method signatures; they were not run against a live Matomo.

## Stop duplicate orders

The database has a unique key on website plus order ID,[^8] so a second order with the same ID is refused with an error.[^9] A reload of the confirmation page therefore cannot double your revenue, if you always send your real order ID. A random ID removes that protection, and with an empty one the tracker sends nothing at all.[^4]

Anonymizing order IDs weakens this. Matomo warns that with that option on, a refreshed confirmation page may be counted twice. [CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france) turns it on for you.[^10]

## Orders the tag missed

Orders whose buyers block the tracker, refuse consent or never reach the confirmation page are not recorded. If your consent rules allow it, send them from the server with the [Tracking HTTP API](doc:matomo/setup/server-side), using `idgoal=0`, `ec_id`, `revenue` and `ec_items`.[^6] Include the visitor ID from the `_pk_id` cookie: an order that does not join the buyer's visit leaves the cart looking abandoned.[^7]

If both the server and the browser send the same order, the first to arrive is kept and the other is refused.
