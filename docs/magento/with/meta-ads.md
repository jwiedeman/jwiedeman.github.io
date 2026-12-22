---
title: Meta Ads on Magento
summary: "Meta's official extension sends matched browser and server events, but it ignores Magento's cookie consent setting."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/README.md
    quotes:
      - 'composer require meta/meta-for-magento2'
      - "The extension requires Magento's MSI (Multi-Source Inventory) modules."
      - 'You should see a "Facebook and Instagram" Icon on the left hand side.'
      - 'Click "Overview" to link a Meta Account.'
      - 'Conversions API, Pixel, Catalog'
  - url: https://packagist.org/packages/facebook/facebook-for-magento2
    quotes:
      - 'This package is abandoned and no longer maintained.'
      - 'The author suggests using the meta/meta-for-magento2 package instead.'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/view/frontend/web/js/metaPixelTracker.js
    quotes:
      - 'eventID: eventId'
      - '// trigger server-side CAPI event for cached pages'
      - "'facebook_businessextension_ssapi_add_to_wishlist'"
      - 'url: trackServerEventUrl,'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/Model/CapiTracker.php
    quotes:
      - "$this->publisher->publish('send.conversion.event.to.meta'"
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/etc/queue_consumer.xml
    quotes:
      - 'send.conversion.event.to.meta.consumer'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/message-queues/manage-message-queues
    quotes:
      - 'Cron jobs are the default mechanism to restart consumers.'
      - 'Cron job consumers_runner runs all defined consumers'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/view/frontend/web/js/initPixel.js
    quotes:
      - '//connect.facebook.net/en_US/fbevents.js'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/Observer/Common.php
    quotes:
      - 'if ($this->cookieHelper->isCookieRestrictionModeEnabled()'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/etc/frontend/events.xml
    quotes:
      - '<event name="checkout_onepage_controller_success_action">'
      - 'trigger_purchase_capi_event'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/Block/Pixel/Purchase.php
    quotes:
      - '$contentIds[] = $item->getSku();'
      - '$subtotal = $order->getGrandTotal();'
      - 'return $priceHelper->currency($subtotal, false, false);'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/Conversion/Model/Tracker/Purchase.php
    quotes:
      - '$subtotal = $order->getGrandTotal();'
      - 'return $this->pricingHelper->currency($subtotal, false, false);'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Directory/Model/PriceCurrency.php
    quotes:
      - '->getBaseCurrency() ->convert($amount, $currentCurrency);'
  - url: https://github.com/magento/meta-for-magento2/blob/v1.7.1/app/code/Meta/BusinessExtension/etc/csp_whitelist.xml
    quotes:
      - '<value id="facebook-connect" type="host">connect.facebook.net</value>'
---

Use Meta's own extension, `meta/meta-for-magento2`.[^1] The older `facebook/facebook-for-magento2` is abandoned, and its own listing points to the new one.[^2] Remove it before installing the replacement.

The extension sets up the Pixel, the Conversions API and the catalog together. After installing, open **Facebook and Instagram > Overview** in the Admin to connect a Meta account. It needs Magento's Multi-Source Inventory modules,[^1] so check that nobody removed them from your store. The behavior below was read from the code of version 1.7.1.

## How events are matched

Each browser event carries an event ID, and the server event uses the same one,[^3] so Meta can [count the pair once](doc:meta-ads/setup/deduplication). A Pixel added by hand, by Tag Manager or by another extension does not know that ID. Its events are counted again. Keep one source.

Add to cart, checkout, payment, purchase, registration and wishlist events start on the server. For every other event, such as a product view, the browser makes an extra request that asks the server to send its copy, because cached pages never reach Magento's code.[^3] An ad blocker that stops that request stops the server copy too.

## Gaps

- **Server events need cron.** They are not sent at once. Magento puts each one in a message queue,[^4] and a consumer named `send.conversion.event.to.meta.consumer` sends it.[^5] By default a cron job starts the consumers.[^6] If browser events arrive in Events Manager and server events do not, [check cron](doc:magento/troubleshoot/common-problems#cron-is-not-running) first.
- **Consent.** The Pixel loader has no check for Cookie Restriction Mode.[^7] The extension reads that setting only before it writes one of its own cookies.[^8] Where consent is required, block the Pixel with your consent tool. Remember the server events, which a browser tool cannot stop.
- **Purchases depend on the success page.** The server event is triggered when that page opens, not when the order is saved.[^9] Customers who do not return from an external payment page are missed by both methods.
- **Products are identified by SKU** in purchase events.[^10] A catalog uploaded by other means must use SKUs as its IDs, or ads cannot match the products.
- **Several currencies.** Both the browser event[^10] and the server event[^11] pass the order total through Magento's price converter, which treats the amount as base currency.[^12] An order total is already in the currency the customer paid in, so it may be converted twice. Compare the value in Events Manager with a real order before trusting revenue from stores that sell in another currency.

The extension adds Meta's hosts to Magento's [security policy](doc:magento/setup/add-scripts#content-security-policy) itself.[^13]
