---
title: Events not firing
summary: The built-in add-ons send few events, cart buttons work without a page load, and purchases depend on the shopper reaching the order page.
status: proven
checked: 2026-12-22
sources:
  - url: https://forum.cs-cart.com/t/google-analytics-add-on-is-not-sending-standard-ecommerce-events/96839
    quotes:
      - "Add to cart event tracking does not exist in the default Google Analytics add-on."
      - "is triggered when a customer visits the Order landing page of your store"
      - "most ADblockers also block tracking scripts and events"
  - url: https://docs.cs-cart.com/latest/developer_guide/core/front-end/ajax.html
    quotes:
      - "CS-Cart uses AJAX very extensively."
      - "If a form has class cm-ajax, its content will be sent as an AJAX request"
      - "name=\"dispatch[checkout.add..817]\" value=\"Add to cart\""
  - url: https://forum.cs-cart.com/t/how-to-add-addl-but-onclick-event-for-tag-manager/59992
    quotes:
      - "In this case changes in the core files are not required"
      - "$.ceEvent('one', 'ce.formajaxpost_' + $(this).parents('form').prop('name'), function () {"
  - url: https://docs.cs-cart.com/latest/developer_guide/core/front-end/microformats.html
    quotes:
      - "The events are used for pre/post AJAX-form submission."
      - "Callback: 'ce.formpost_[FORM_NAME]', [form, clicked_elm]."
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/changing_attributes/add_custom_js_code.html
    quotes:
      - "CS-Cart and Multi-Vendor move scripts to the end of the page code."
      - "the checkout page has only Content, and all other blocks are removed by default"
  - url: https://docs.cs-cart.com/latest/developer_guide/addons/compatibility/adapting_4143_to_4151.html
    quotes:
      - "we introduced a new tool that allows users to refuse optional cookies"
      - "data-name=\"cookie_name\""
      - "'name' => 'cookie_name'"
  - url: https://docs.cs-cart.com/latest/history/4152.html
    quotes:
      - "The statistics of visits were not tracked when the GDPR add-on was enabled. Fixed."
  - url: https://docs.cs-cart.com/latest/history/4161.html
    quotes:
      - "Sales were not tracked when the GDPR add-on was enabled. Fixed."
  - url: https://docs.cs-cart.com/latest/history/4171.html
    quotes:
      - "Some JS scripts were not loaded if \"Cookie consent\" setting was set to \"None\". Fixed."
  - url: https://docs.cs-cart.com/latest/history/4131.html
    quotes:
      - "There were incorrect names of some parameters in the request to the Google Analytics. Fixed."
  - url: https://docs.cs-cart.com/latest/user_guide/orders/order_statuses/index.html
    quotes:
      - "the system is awaiting the response from a payment method"
      - "A customer places an order, and the order is placed with the Incomplete status"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/gdpr/compliance.html
    quotes:
      - "Open the storefront in a new private browsing window so that an earlier choice doesn't affect the test."
  - url: https://forum.cs-cart.com/t/cart-power-add-on-google-tag-manager-gtm/59870
    quotes:
      - "The add-on could already report a purchase from the server on an order status change"
order: 2
---

Open the store in a private window, so that an earlier cookie choice does not affect the test,[^12] and turn off your ad blocker. Then look at the browser's network panel.

| What you see | Read |
|---|---|
| No request at all, on any page | [Nothing loads](#nothing-loads) |
| Requests start only after you accept cookies, or never | [Consent](#consent-holds-the-script-back) |
| Page views arrive, cart additions do not | [Cart additions](#cart-additions-never-arrive) |
| Everything arrives except some orders | [Orders](#orders-are-missing) |

## Nothing loads

View the page source and search for the tag. If it is not there, the code never reached the page. [Clear the cache by hand](doc:cs-cart/troubleshoot/common-problems#a-change-does-not-show), above all after adding a hook file. If the tag is missing only in the checkout, it is probably in a footer or header block, and the checkout has only its own content by default.[^5]

If the tag is there but reports an error, look at the order. CS-Cart moves scripts to the end of the page,[^5] so an inline script can run before the library it calls, or a consent default can run after the tag it should control. Add `data-no-defer` to both, as in [add scripts and tags](doc:cs-cart/setup/add-scripts).

## Consent holds the script back

Since version 4.15.1, a store can let shoppers refuse optional cookies.[^6] A script marked with `data-name` waits until its service is accepted. If it never starts, compare the `data-name` with the service name in the `klaro_config` file. CS-Cart's guide uses the same value for both.[^6]

Three old versions had faults of their own:

| Fault | Fixed in |
|---|---|
| Visits not sent to Google Analytics while the GDPR add-on was on | 4.15.2[^7] |
| Sales not sent to Google Analytics while the GDPR add-on was on | 4.16.1[^8] |
| Some scripts not loaded with cookie consent set to **None** | 4.17.1[^9] |

## Cart additions never arrive

The built-in Google Analytics add-on has no such event,[^1] so nothing is broken. The [pixel add-on](doc:cs-cart/with/meta-ads) does have one.

If you wrote your own tag, the usual mistake is waiting for a cart page. The cart button normally submits its form in the background,[^2] and no page loads. CS-Cart runs a JavaScript event around each of these forms, named after the form.[^4] This listener, adapted from an answer on CS-Cart's forum,[^3] sends one `dataLayer` event after the store has replied:

```html
<script>
document.addEventListener('DOMContentLoaded', function () {
  var $ = Tygh.$;
  $(document).on('click', 'button[type="submit"][name^="dispatch[checkout.add"]', function () {
    var form = $(this).parents('form').prop('name');
    $.ceEvent('one', 'ce.formajaxpost_' + form, function () {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'cs_add_to_cart', form_name: form });
    });
  });
});
</script>
```

In a template file, wrap the JavaScript in `{literal}`. We have not run it on a live store. Test three cases: a normal click, a click with a required option left empty, and a theme whose button is a link or an `<input>`. The listener stays armed if the form is not sent, so the second case can produce two events on the next click. The event says that the store replied, not that the product was added, so check for a refusal such as "out of stock" before you count it.

## Orders are missing

The Google Analytics add-on reports an order when the customer opens the order landing page.[^1] It misses:

- shoppers who pay on another site and close the tab
- shoppers with an ad blocker, which CS-Cart's team names as a cause as well[^1]
- orders you enter in the admin panel, because no shopper sees the page

Compare a week of orders in the admin panel with GA4 by order number. If most of the missing ones used one payment method, its return page is the likely cause. Do not count orders with the status **Incomplete**. They are still waiting for an answer from the payment method.[^11]

If the gap is too wide, report orders from the server when their status changes. Cart-Power's paid Tag Manager add-on says that it can,[^13] and GA Pro [appears to](doc:cs-cart/with/google-analytics#replacing-the-add-on).

Before version 4.13.1, the add-on sent some values to Google under the wrong names.[^10]
