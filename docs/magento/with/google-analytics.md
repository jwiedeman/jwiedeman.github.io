---
title: Google Analytics on Magento
summary: The built-in GA4 module sends page views and purchases only, and it stays silent until cookies are accepted if Cookie Restriction Mode is on.
status: reviewed
checked: 2026-12-16
sources:
  - https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-analytics
  - https://github.com/magento/magento2/blob/2.4-develop/app/code/Magento/GoogleGtag/view/frontend/web/js/google-analytics.js
  - https://github.com/magento/magento2/blob/2.4-develop/app/code/Magento/GoogleGtag/Block/Ga.php
  - https://developers.google.com/analytics/devguides/collection/ga4/reference/events
---

Magento 2.4.5 and later include a GA4 module, `Magento_GoogleGtag`, in both Open Source and Adobe Commerce.

## Turn it on

1. Go to **[[fact:magento#google_api_path]]**.
2. Expand **Google GTag**, then **Google Analytics4**.
3. Set **Enable** to **Yes**, enter the Measurement ID and save.

The separate **Google Analytics** section on that page is the old Universal Analytics module. Leave it off. It sends to a service that no longer accepts data.

## What it sends

| Event | Sent by the module |
|---|---|
| `page_view` | Yes, on every page |
| `purchase` | Yes, on the order success page |
| `view_item`, `view_item_list`, `add_to_cart`, `begin_checkout` | No |

With no events between the page view and the purchase, GA4's ecommerce funnel reports stay almost empty. You need an extension or your own code for the rest.

The purchase event has its own limits:

- `value` is the order grand total, so it includes tax and shipping. Google's definition of `value` leaves both out.
- Items carry SKU, name, price and quantity. There is no category, brand, variant or coupon.
- If one checkout creates several orders (multiple shipping addresses), only the first order's ID and total are sent, with the items of all of them.
- It runs in the browser on the success page. A customer who pays and never returns is not counted.

## Cookie Restriction Mode

When it is on, the module checks for Magento's consent cookie as the page loads and does nothing without it. Accepting the notice does not start tracking on the current page. It starts on the next one, so the landing page and its campaign source can be lost. The module does not use Google consent mode.

## Avoid double counting

The module does not look for other Google tags. Turn it off before you add an extension or a [Tag Manager](doc:google-tag-manager/setup/install) container that sends to the same property, or each page view and order is counted twice.
