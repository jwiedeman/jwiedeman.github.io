---
title: Meta Ads on PrestaShop
summary: "What the PrestaShop Social module sends to Meta, why its purchase value is lower than your order total, and why consent does not stop its server events."
applies_to: ps_facebook 1.38
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/README.md
    quotes:
      - 'PrestaShop Social with Facebook & Instagram (ps_facebook)'
      - 'This module is compliant with PrestaShop 1.7+.'
      - 'window.doNotConsentToPixel = true;'
      - 'You can call custom Pixel event by using hook: actionFacebookCallPixel'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/classes/Provider/EventDataProvider.php
    quotes:
      - '$type = ''ViewCategory'';'
      - '$type = ''ViewCMS'';'
      - '$type = ''CombinationProduct'';'
      - '$type = $op === ''up'' ? ''IncreaseProductQuantityInCart'' : ''DecreaseProductQuantityInCart'';'
      - '$type = ''RemoveProductFromCart'';'
      - '$type = ''CompleteRegistration'';'
      - 'return $this->getCommonData(''CustomizeProduct'');'
      - '$type = ''Subscribe''; $customData = [ ''content_name'' => pSQL($params[''email'']),'
      - '''value'' => (float) ($order->total_paid_tax_excl),'
      - '''value'' => $this->productRepository->getSalePrice($idProduct, $idProductAttribute, $cartId),'
      - '''value'' => $cart->getOrderTotal(false),'
      - '''value'' => $product[''price_tax_exc''],'
      - '''eventID'' => uniqid($eventType . ''_'' . $time . ''_'', true),'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/views/templates/hook/header.tpl
    quotes:
      - 'fbq(''track'', ''PageView'');'
      - 'fbq(''consent'', !!window.doNotConsentToPixel ? ''revoke'' : ''grant'');'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/classes/Dispatcher/EventDispatcher.php
    quotes:
      - '// Events are related to actions on the shop, not the back office'
      - '$this->conversionHandler->handleEvent($eventData); } return $this->pixelHandler->handleEvent($eventData, $name);'
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - '| `CustomizeProduct` | When a person customizes a product.'
      - '| `AddToCart` | When a product is added to the shopping cart.'
      - '| `Subscribe` | When a person applies to a start a paid subscription for a product or service you offer.'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/classes/Repository/ProductRepository.php
    quotes:
      - 'return Product::getPriceStatic( $productId, true, $attributeId, 6, null, false, true, 1,'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Wrapper/OrderWrapper.php
    quotes:
      - '''value'' => (float) $order->total_paid,'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/ps_facebook.php
    quotes:
      - 'manage all your Facebook accounts and products from one place'
      - 'if ($stepObject instanceof CheckoutAddressesStep) { return (bool) $stepObject->isCurrent();'
  - url: https://github.com/PrestaShopCorp/ps_facebook/blob/v1.38.19/classes/Handler/ApiConversionHandler.php
    quotes:
      - '->setClientIpAddress($remoteAddr)'
      - '->setEmail($customerInformation[''email''])'
      - '->setPhone($customerInformation[''phone''])'
      - 'public function handleEvent($params) { if (empty($this->pixelId)) { return; }'
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - 'sent to the same Pixel ID within 48 hours, we discard the subsequent events'
---

The official module is **PrestaShop Social with Facebook & Instagram** (`ps_facebook`). It manages your Facebook accounts and products from the back office[^8] and sends events through the pixel and the Conversions API.[^4] It needs PrestaShop 1.7 or later.[^1] This page was read from the code of version 1.38.19.

## What it sends

| Kind | Events[^2] |
|---|---|
| Standard Meta events | `ViewContent`, `Search`, `AddToCart`, `InitiateCheckout`, `Purchase`, `CompleteRegistration`, `Contact`, `CustomizeProduct`, `Subscribe` |
| The module's own names | `ViewCategory`, `ViewCMS`, `CombinationProduct`, `IncreaseProductQuantityInCart`, `DecreaseProductQuantityInCart`, `RemoveProductFromCart` |

The names in the second row are not in Meta's list of standard events.[^5] To optimize for category views you need a custom conversion.

`PageView` goes from the browser only.[^3] The others go from the browser and from the server with the same event ID,[^4] so Meta counts them once.[^10] A second pixel in the theme or in Tag Manager does not share those IDs and is counted again. Remove it.

Three events need care:

- **`Subscribe` is a newsletter sign-up here.** Meta defines it as the start of a paid subscription,[^5] so do not optimize for it. The module also puts the person's email address, unhashed, in the event's `content_name`.[^2] Raise this with whoever handles privacy for the shop.
- **`InitiateCheckout` is sent at the address step**, not when checkout opens.[^8] Visitors who leave at the personal details step are not counted, and a checkout without that standard step sends nothing.
- **`Purchase` can repeat.** The module does not record which orders it has sent, and it makes a new event ID each time.[^2] If the customer reloads the confirmation page, Meta can count a second sale.

## Purchase value excludes tax

The module sends the order total **without tax**.[^2] The official Google Analytics module sends it [with tax](doc:prestashop/with/google-analytics#order-numbers).[^7] In a country with 20% VAT, Meta therefore shows about 17% less revenue than GA4 for the same orders. This is expected and not data loss.

`ViewContent` and `InitiateCheckout` also exclude tax,[^2] but `AddToCart` sends the price of one unit **including** tax.[^2][^6] Do not compare values between these events.

Other things that make the numbers differ:

- Orders created in the back office are not sent. The module only handles the shop itself.[^4]
- The purchase is sent on the order confirmation page, for the server copy too. A customer who never returns from the payment page is missing from both.

## Consent

The module shows no banner. It sets pixel consent to *granted* unless this variable exists before the module's code runs:[^1][^3]

```html
<script>
  window.doNotConsentToPixel = true;
</script>
```

**That controls the browser pixel only.** The server events are sent while PrestaShop builds the page, and the code that sends them checks for a pixel ID and not for consent.[^9] They include the visitor's IP address and, for a known customer, email address, phone number and other details.[^9]

If you need consent before any data goes to Meta, use a consent module that says it supports `ps_facebook`, and check that the server events stop as well. The browser's network tab does not show them, so you have to ask the vendor or read the module's code.

## Send events from other modules

A module can send its own event through this one:[^1]

```php
Hook::exec('actionFacebookCallPixel', [
    'eventName' => 'AddToWishlist',
    'module' => 'mywishlist',
    'id_product' => $productId,
]);
```
