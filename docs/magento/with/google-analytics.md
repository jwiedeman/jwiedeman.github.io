---
title: Google Analytics on Magento
summary: "The built-in GA4 module sends page views and purchases only, and it stays silent until cookies are accepted if Cookie Restriction Mode is on."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-analytics
    quotes:
      - 'Starting with the 2.4.5 release, the Google services integration is updated to support use of the GTag APIs.'
      - 'In the left panel, expand Sales and choose Google API.'
      - 'Enter your Measurement ID.'
      - 'On July 1, 2023, standard Universal Analytics properties will no longer process data.'
      - 'If you enable the Cookie Restriction Mode, Google Analytics does not collect data about visitors unless they have accepted cookies.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/etc/adminhtml/system.xml
    quotes:
      - '<label>Google GTag</label>'
      - '<label>Google Analytics4</label>'
      - '<label>Measurement ID</label>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/view/frontend/web/js/google-analytics.js
    quotes:
      - 'if (config.isCookieRestrictionModeEnabled) {'
      - 'allowedCookies = $.mage.cookies.get(config.cookieName);'
      - 'if (window.gtag) {'
      - "gtag('config', measurementId, { 'anonymize_ip': true });"
      - 'var purchaseObject = config.ordersTrackingData.orders[0];'
      - "purchaseObject['items'] = config.ordersTrackingData.products;"
      - "gtag('event', 'purchase', purchaseObject);"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/Block/Ga.php
    quotes:
      - "'item_id' => $this->_escaper->escapeHtml($item->getSku()),"
      - "'price' => round((float) $item->getPrice(), 2),"
      - "'quantity' => (int)$item->getQtyOrdered()"
      - "'transaction_id' => $order->getIncrementId(),"
      - "'value' => round((float) $order->getGrandTotal(), 2),"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/etc/frontend/events.xml
    quotes:
      - 'checkout_onepage_controller_success_action'
      - 'multishipping_checkout_controller_success_action'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Don't include shipping or tax."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "Because the event is sent automatically, you don't need to send pageview data to Analytics manually."
---

Magento 2.4.5 and later support Google's gtag API.[^1] The GA4 module, `Magento_GoogleGtag`, is part of the open-source code. This page describes it in 2.4.9.

## Turn it on

The fields are in the Google API section of the store configuration.[^2]

1. Go to **[[fact:magento#google_api_path]]**.
2. Expand **Google GTag**, then **Google Analytics4**.
3. Set **Enable** to **Yes**, enter the Measurement ID and save.

The separate **Google Analytics** section on that page is for Universal Analytics, which stopped processing data in standard properties on July 1, 2023.[^1] Leave it off, unless you use the [Tag Manager setting](doc:magento/with/google-tag-manager) that Adobe Commerce keeps there.

## What it sends

The module's script makes two kinds of call: a `config` for the measurement ID, and a `purchase` event when there is order data.[^3]

| Event | Sent by the module |
|---|---|
| `page_view` | Yes, on every page: `config` triggers it[^7] |
| `purchase` | Yes, on the order success page[^5] |
| `view_item`, `view_item_list`, `add_to_cart`, `begin_checkout` | No |

With no events between the page view and the purchase, GA4's ecommerce funnel reports stay almost empty. You need an extension or your own code for the rest.

The purchase event has its own limits:

- `value` is the order grand total,[^4] so it includes tax and shipping. Google says to leave both out.[^6]
- Items carry SKU, name, affiliation, price and quantity.[^4] There is no category, brand, variant or coupon.
- If one checkout creates several orders (multiple shipping addresses), only the first order's ID and total are sent, with the items of all of them.[^3]
- It runs in the browser on the success page. A customer who pays and never returns is not counted.

## Cookie Restriction Mode

When it is on, the module looks for Magento's consent cookie as the page loads and does nothing without it.[^3] The script does not listen for the visitor's answer, so accepting the notice starts tracking on the next page, not the current one. The landing page and its campaign source can be lost. The module sends no Google consent mode commands.

## Avoid double counting

If another script has already defined `gtag`, the module uses it, but still sends its own `config` and `purchase`.[^3] It does not check whether the property is already being measured. Turn the module off before you add an extension or a [Tag Manager container](doc:google-tag-manager/setup/install) that sends to the same property.

Page views would be counted twice. Purchases may be too: GA4 only [drops a repeated order](doc:google-analytics/setup/ecommerce#stop-duplicate-orders) when both copies carry the same transaction ID, and the module uses the order number customers see.[^4]
