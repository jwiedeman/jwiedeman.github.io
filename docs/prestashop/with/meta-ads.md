---
title: Meta Ads on PrestaShop
summary: What the PrestaShop Social module sends to Meta, why its purchase value is lower than your order total, and how to connect consent.
applies_to: ps_facebook 1.38
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/PrestaShopCorp/ps_facebook
---

The official module is **PrestaShop Social with Facebook & Instagram** (`ps_facebook`). It connects your Meta business account, the product catalog, the pixel and the Conversions API. It needs PrestaShop 1.7 or later.

## What it sends

`PageView`, `ViewContent`, `ViewCategory`, `Search`, `AddToCart`, `InitiateCheckout`, `Purchase`, `CompleteRegistration`, `Contact` and `CustomizeProduct`.

`PageView` goes from the browser only. The others go from the browser and from the server with the same event ID, so Meta counts them once. A second pixel in the theme or in Tag Manager does not share those IDs and is counted again. Remove it.

`ViewCategory` and `CustomizeProduct` are not standard Meta events. To optimize for category views you need a custom conversion.

## Purchase value excludes tax

The module sends the order total **without tax**. Google's module for PrestaShop sends it with tax. In a country with 20% VAT, Meta therefore shows about 17% less revenue than GA4 for the same orders. This is expected and not data loss.

Other things that make the numbers differ:

- Orders created in the back office are not sent. The module only handles the shop itself.
- The purchase is sent on the order confirmation page, for the server copy too. A customer who never returns from the payment page is missing from both.

## Consent

The module shows no banner. It sets pixel consent to *granted* unless this variable exists before the module's code runs:

```html
<script>
  window.doNotConsentToPixel = true;
</script>
```

That controls the **browser** pixel. The server events are sent while PrestaShop builds the page and do not read this variable. If you need consent before any data goes to Meta, use a consent module that says it supports `ps_facebook`, and check that the server events stop as well.

## Other modules

A module can send its own event through this one:

```php
Hook::exec('actionFacebookCallPixel', [
    'eventName' => 'AddToWishlist',
    'module' => 'mywishlist',
    'id_product' => $productId,
]);
```
