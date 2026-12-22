---
title: Events not firing
summary: "Find out why a tag misses events on Magento: checkout security, cookie consent, add to cart without a page load, or a success page that opens once."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.adobe.com/commerce/php/development/security/content-security-policies
    quotes:
      - 'CSP is configured in restrict-mode by default for payment pages in the storefront and admin areas, and in report-only mode for all other pages.'
      - 'Refused to execute inline script because it violates the following Content Security Policy directive'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/start/compliance/privacy/compliance-cookie-law
    quotes:
      - 'In the left navigation panel under General, choose Web.'
      - 'Set Cookie Restriction Mode to Yes.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/marketing/google-tools/google-analytics
    quotes:
      - 'If you enable the Cookie Restriction Mode, Google Analytics does not collect data about visitors unless they have accepted cookies.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/web/js/catalog-add-to-cart.js
    quotes:
      - "$(document).trigger('ajax:addToCart', {"
      - 'if (res.backUrl) {'
      - "'response': res"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/etc/config.xml
    quotes:
      - '<redirect_to_cart>0</redirect_to_cart>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/view/frontend/web/js/model/step-navigator.js
    quotes:
      - 'window.location.hash = hash;'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/Controller/Onepage/Success.php
    quotes:
      - '$session->clearQuote();'
      - "setPath('checkout/cart')"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/Model/Session.php
    quotes:
      - '$this->setLastSuccessQuoteId(null);'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/etc/frontend/events.xml
    quotes:
      - 'multishipping_checkout_controller_success_action'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Customer/view/frontend/web/js/customer-data.js
    quotes:
      - 'this.data[sectionName] = ko.observable({});'
      - "options.sectionLoadUrl = url.build('customer/section/load');"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/Controller/Result/JsFooterPlugin.php
    quotes:
      - 'Moves all JavaScript tags to the end of body if this feature is enabled.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/adminhtml/system.xml
    quotes:
      - '<label>Move JS code to the bottom of the page</label>'
  - url: https://docs.hyva.io/welcome/technical-vision.html
    quotes:
      - 'got rid of the parts we would gladly live without (Knockout, RequireJS, and jQuery)'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/setup/application-modes
    quotes:
      - 'Some fields, such as the Advanced and Developer system configuration sections in the Admin, are not available in production mode.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/config.xml
    quotes:
      - '<move_script_to_bottom>0</move_script_to_bottom>'
order: 2
---

Start from where the event goes missing. Magento treats checkout, the cart and the order page differently from every other page.

| Symptom | Likely cause |
|---|---|
| Works on product pages, not in checkout | [Security policy](#checkout-blocks-the-tag) |
| Nothing on the first page, fine later | [Cookie Restriction Mode](#cookies-were-not-accepted-yet) |
| No add to cart event | [No page load](#add-to-cart-does-not-load-a-page) |
| Only one page view in checkout | [Steps change the hash](#checkout-steps-are-one-page) |
| Purchase cannot be seen twice | [The success page opens once](#the-success-page-opens-once) |
| Cart or customer values are empty | [The data was not loaded yet](#cart-or-customer-data-is-empty) |

## Checkout blocks the tag

From 2.4.7, payment pages enforce a content security policy, while other pages only report problems.[^1] Open the browser console at checkout and look for an error that names the policy, such as "Refused to execute inline script".[^1] Then [allow the script or its host](doc:magento/setup/add-scripts#content-security-policy). For Custom HTML tags, see [Tag Manager on Magento](doc:magento/with/google-tag-manager#custom-html-tags-fail-in-checkout).

## Cookies were not accepted yet

Look under **Stores > Settings > Configuration > General > Web** for **Cookie Restriction Mode**.[^2] When it is on, Magento's own Google Analytics module sends nothing until the visitor accepts.[^3] Test in a private window: check before you accept, then accept and open a second page.

Tags you added yourself do not follow this setting unless their code checks it.

## Add to cart does not load a page

The standard button sends the product in the background. A tag that waits for a cart page never fires, because by default the shopper stays where they are.[^5] When the server answers, Magento triggers a jQuery event with the SKU, the product IDs and the server's response:[^4]

```js
require(['jquery'], function ($) {
    $(document).on('ajax:addToCart', function (event, data) {
        console.log(data.sku, data.productIds, data.response);
    });
});
```

This sample was not run against a live store. The event fires before Magento looks at the answer, so it does not prove that the product was added. If the response has a `backUrl`, Magento sends the shopper to that address next.[^4] Compare the cart before and after in your tests, and send the event fast enough to survive that redirect.

## Checkout steps are one page

Going from shipping to payment only changes the part of the address after `#`.[^6] Trigger on that history change, not on a page view.

## The success page opens once

Opening the order success page clears the finished cart from the session.[^7] That also clears the marker the page needs, so a reload goes back to the cart.[^8] This stops most double counting, but you cannot reopen the page to debug it. Open your tag debugger before you place the test order, and place a new order for each try.

Orders shipped to several addresses finish on a different page, with its own Magento event.[^9] A trigger tied to `checkout/onepage/success` misses them.

## Cart or customer data is empty

`customerData.get('cart')()` returns an empty object until the data is ready. Magento reads it from the browser or requests it from `customer/section/load`.[^10] `customerData.get('cart')` itself is a Knockout observable, so subscribe to it instead of reading the value once.

## The tag runs, but too late

If **Move JS code to the bottom of the page** is on,[^12] Magento moves the scripts in the page, including those you put in the head, to the end of the body.[^11] It is off by default.[^15] A consent or Tag Manager script then starts after the content. Turn the setting off if early tags matter more than the speed gain. It sits in the **Developer** section of the configuration, which the Admin hides in production mode.[^14]

## The theme is Hyvä

Hyvä has no RequireJS, jQuery or Knockout.[^13] Any code that starts with `require([...])`, including the sample above, fails there. Ask the tag's vendor for a Hyvä version.
