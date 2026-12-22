---
title: Google Analytics on PrestaShop
summary: "What the official ps_googleanalytics module sends, and the events whose names promise more than they measure."
applies_to: ps_googleanalytics 6.1
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/ps_googleanalytics.php
    quotes:
      - '$this->ps_versions_compliancy = [''min'' => ''8.2.0'', ''max'' => _PS_VERSION_];'
      - '$this->displayName = $this->trans(''Google Analytics'''
      - '$output = $gaTagHandler->generate($this->context->cookie->ga_admin_refund); unset($this->context->cookie->ga_admin_refund);'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Form/ConfigurationForm.php
    quotes:
      - 'Google Analytics 4 tracking ID starts with "G-".'
      - 'Re-send failed orders'
      - 'Canceled order states'
      - 'Enable Back Office Tracking'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookDisplayBeforeBodyClosingTag.php
    quotes:
      - 'if ($this->context->controller->php_self != ''authentication'' || isset($_GET[''create_account''])) {'
      - 'if ($this->context->controller->php_self != ''registration'' &&'
      - '$(\''article[data-id-product="'' . $productId . ''"] a.quick-view\'').on( "click", function() {'' . $this->module->getTools()->renderEvent(''select_item'', $eventData)'
      - '$allowed_controllers = [''order'', ''orderopc'', ''checkout''];'
      - '// Flush events stored in data storage from previous pages'
      - '''view_item_list'','
      - 'if ($this->context->controller->php_self != ''cart'') {'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookDisplayFooterProduct.php
    quotes:
      - '// If the user got to the product page from previous page on our shop, // we will also send select_item event.'
      - 'We will also try to get the information about the last visited listing.'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/views/js/ganalytics.js
    quotes:
      - 'prestashop.on(''updateCart'', flushQueue);'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookDisplayOrderConfirmation.php
    quotes:
      - '''add_payment_info'', [ ''currency'' => $orderData[''currency''],'
      - '// If the customer is revisiting confirmation screen and the order was already sent, we don''t do anything'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Wrapper/OrderWrapper.php
    quotes:
      - '''transaction_id'' => (int) $order->id,'
      - '''value'' => (float) $order->total_paid,'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookActionObjectProductInCartDeleteBefore.php
    quotes:
      - '$item = $productWrapper->prepareItemFromProduct($product, false);'
      - '''value'' => $item[''price''] * $item[''quantity''],'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Wrapper/ProductWrapper.php
    quotes:
      - '''quantity'' => 1,'
      - '$item[''item_id''] .= ''-'' . $product[''id_product_attribute''];'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookActionOrderStatusPostUpdate.php
    quotes:
      - 'if (empty($gaCancelledStates) || !in_array($this->params[''newOrderStatus'']->id, $gaCancelledStates)) {'
      - '$this->context->cookie->ga_admin_refund = $jsCode;'
      - '// We refund it and set the "sent" flag to true'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookActionProductCancel.php
    quotes:
      - '''item_id'' => (int) $idProduct,'
      - '$orderDetail->product_id . ''-'' . $orderDetail->product_attribute_id;'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookDisplayBackOfficeHeader.php
    quotes:
      - '// Process manual orders instantly, we have their IDs in cookie'
      - '// We go GA_BACKLOAD_DAYS into the past and at least 30 minutes old'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Database/Install.php
    quotes:
      - 'Configuration::updateValue(''GA_BACKLOAD_ENABLED'', false);'
      - 'Configuration::updateValue(''GA_CANCELLED_STATES'', json_encode([Configuration::get(''PS_OS_CANCELED'')]));'
      - 'Configuration::updateValue(''GA_BACKLOAD_DAYS'', 30);'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/views/templates/hook/ps_googleanalytics.tpl
    quotes:
      - '{literal}function gtag(){dataLayer.push(arguments);}{/literal} gtag(''js'', new Date()); gtag( ''config'','
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookActionCarrierProcess.php
    quotes:
      - '''add_shipping_info'', $eventData'
      - '// Store it into our repository so we can flush it on next page load'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/catalog/_partials/miniatures/product-quickview.tpl
    quotes:
      - '<button class="{$componentName}__quickview-button btn btn-tertiary btn-square-icon outline js-quickview"'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/PaymentModule.php
    quotes:
      - '(float) $cart->getOrderTotal(true, Cart::BOTH, $order->product_list, $carrierId),'
      - '$order->total_paid = $order->total_paid_tax_incl;'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/Adapter/Order/CommandHandler/IssuePartialRefundHandler.php
    quotes:
      - 'Hook::exec(''actionProductCancel'', [''order'' => $order,'
  - url: https://github.com/PrestaShop/ps_onepagecheckout/blob/v0.6.7/src/Checkout/Ajax/Carrier/OnePageCheckoutSelectCarrierHandler.php
    quotes:
      - 'receive it on every selection'
      - '\Hook::exec(''actionCarrierProcess'', [''cart'' => $this->context->cart]);'
  - url: https://github.com/PrestaShop/ps_onepagecheckout/blob/v0.6.7/src/Checkout/Ajax/Submit/OnePageCheckoutSubmitProcessor.php
    quotes:
      - '\Hook::exec(''actionCarrierProcess'', [''cart'' => $checkoutSession->getCart()]);'
---

PrestaShop's own free module, **Google Analytics** (`ps_googleanalytics`), adds the tag and ecommerce events. Version 6.1 needs PrestaShop 8.2 or later.[^1] Enter the `G-` ID in the module's settings.[^2] This page was read from the code of version 6.1.0.

Do not add another Google tag for the same property through the theme, another module or Tag Manager. Every page view would be counted twice.

## Events

| Event | When it is sent |
|---|---|
| `view_item_list`, `view_cart`, `search` | The page is shown [^3] |
| `view_item` | The product page is shown [^4] |
| `select_item` | A product page is opened **from any page of the shop**,[^4] or a quick view link is clicked [^3] |
| `add_to_cart`, `remove_from_cart` | Stored on the server when the cart changes, then sent to the browser after the cart updates [^5] or on the next page [^3] |
| `begin_checkout` | The checkout page is opened [^3] |
| `add_shipping_info` | The carrier step is submitted. Sent on the next page.[^14] |
| `add_payment_info`, `purchase` | Both on the order confirmation page [^6] |
| `login` | The **login page is opened**, whether or not anyone logs in [^3] |
| `sign_up` | The **registration page is opened**, whether or not an account is made [^3] |
| `refund` | An order reaches a status you listed as canceled,[^10] or products are canceled [^11] or refunded [^18] on the order page |

Do not use `login` or `sign_up` as key events. `add_payment_info` always equals `purchase`, so it says nothing about where people abandon checkout.

`select_item` is not a click on a list. A link from the cart or the home page counts too. The list name is included only if the last list the person saw was the page they came from.[^4] The quick view part works in themes built like Classic. The code looks for a link with the class `quick-view`,[^3] and Hummingbird uses a button without it.[^16]

`remove_from_cart` always reports a quantity of 1 when a whole line is deleted, even if it held five.[^8][^9] Do not calculate a net cart value from it.

## Order numbers

`transaction_id` is the **numeric order ID**,[^7] not the reference (such as `XKBKNABJK`) that customers see. Use the ID when you compare GA4 with the back office.

`value` is the order total,[^7] including tax and shipping.[^17] The module records which orders it has sent, so reloading the confirmation page does not count a sale twice.[^6]

## Refunds and late orders depend on the back office

Refunds, and orders created by staff, are sent by the browser of the **employee** who is logged in.[^10][^12] Nothing goes from the server to Google. An ad blocker on that computer stops them, and so does a role that [lacks View on the module](doc:prestashop/admin/roles#tracking-stops-for-staff-who-lack-view-on-a-module).

A refund waits in the employee's cookie until that person opens an order page.[^1] The cookie holds one refund, and the order is marked as sent at once.[^10] This has two results:

- **Cancel ten orders in bulk and GA4 gets only the last refund.**
- A refund that the payment provider triggers, with no employee involved, never arrives.

Two settings to decide on:[^2]

- **Re-send failed orders** is off on a new installation.[^13] It sends orders that never reached the confirmation page, the next time someone opens the back office. It looks back 30 days by default and skips orders younger than 30 minutes.[^12] These sales arrive late and belong to the employee's browser, so their traffic source is wrong. The revenue total gets better and attribution slightly worse.
- **Canceled order states** must list every status that means a refund. A new installation lists only Canceled.[^13] Add Refunded if you use it.

When one product variant is canceled, the module cuts the item ID at the dash: `12-34` becomes `12`.[^11] The refunded item then does not match the item that was sold, which was sent as `12-34`.[^9]

## Missing from the module

- **Consent.** The module's tag has no consent settings and loads for everyone.[^15] Use a consent module that blocks it or sets [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2) first.
- **One-page checkout.** PrestaShop's one-page checkout reports the carrier each time one is chosen[^19] and again when the order is submitted,[^20] so one checkout can send several `add_shipping_info` events. Count users or sessions, not events.
