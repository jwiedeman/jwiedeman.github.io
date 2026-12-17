---
title: Adobe Commerce (Magento)
summary: A self-hosted PHP ecommerce platform, sold by Adobe as Adobe Commerce and free to run as Magento Open Source.
status: imported
---

Magento runs online stores, from one shop to many brands, languages and currencies on one installation. There are two editions on the same code base:

- **Magento Open Source** is free. You host and maintain it.
- **Adobe Commerce** is the paid edition. It adds features such as built-in Tag Manager support, and can run on Adobe's cloud.

It suits stores that need deep customization and have developers to look after it. Updates, security patches and hosting are ongoing work. A small shop without that support is usually better off on a hosted platform such as [BigCommerce](doc:bigcommerce).

## How pages are built

These parts decide how tracking behaves on a Magento store.

**Layout XML.** XML files decide which blocks and scripts appear on which page. `default.xml` applies everywhere. Files such as `catalog_product_view.xml` apply to one page type. A script in the wrong file does not appear where you expect.

**RequireJS and Knockout.** The standard Luma front end loads its JavaScript through RequireJS. Checkout is a Knockout app that moves between steps without a page load; only the part of the address after `#` changes.

**Full page cache.** Every visitor gets the same stored HTML. Cart contents and customer names arrive later through a request to `/customer/section/load/`. A script that reads them from the HTML gets nothing.

**Hyvä.** Many stores replace Luma with this theme, which uses Alpine.js and drops RequireJS and Knockout. Extensions written for Luma often fail there. Check compatibility before buying one.

## Ecommerce Data Layer

### Product Page Data

Push `view_item` on product detail pages. The `ecommerce: null` push prevents data bleed from previous events:

```javascript
window.dataLayer = window.dataLayer || [];
dataLayer.push({ ecommerce: null });
dataLayer.push({
    'event': 'view_item',
    'ecommerce': {
        'currency': 'USD',
        'value': 49.99,
        'items': [{
            'item_id': 'MAG-SKU-001',
            'item_name': 'Wireless Headphones',
            'item_brand': 'AudioCo',
            'item_category': 'Electronics',
            'item_category2': 'Audio',
            'item_variant': 'Black',
            'price': 49.99,
            'quantity': 1
        }]
    }
});
```

### Checkout Tracking

Use mixins to intercept actions at the model level. Track step progression via the step navigator:

```javascript
// view/frontend/web/js/step-navigator-mixin.js
define(['mage/utils/wrapper'], function (wrapper) {
    'use strict';
    return function (stepNavigator) {
        stepNavigator.navigateTo = wrapper.wrap(
            stepNavigator.navigateTo,
            function (originalFn, code, scrollToElement) {
                window.dataLayer = window.dataLayer || [];
                dataLayer.push({
                    'event': 'checkout_step',
                    'checkout_step_name': code
                });
                return originalFn(code, scrollToElement);
            }
        );
        return stepNavigator;
    };
});
```

Register in `requirejs-config.js`:

```javascript
var config = {
    config: {
        mixins: {
            'Magento_Checkout/js/model/step-navigator': {
                'Vendor_Analytics/js/step-navigator-mixin': true
            }
        }
    }
};
```

### Order Success Page

Build a Block class to retrieve order data from the checkout session:

```php
<?php
namespace Vendor\Analytics\Block;

use Magento\Framework\View\Element\Template;
use Magento\Checkout\Model\Session as CheckoutSession;

class OrderSuccess extends Template
{
    private CheckoutSession $checkoutSession;

    public function __construct(
        Template\Context $context,
        CheckoutSession $checkoutSession,
        array $data = []
    ) {
        parent::__construct($context, $data);
        $this->checkoutSession = $checkoutSession;
    }

    public function getOrderData(): ?array
    {
        $order = $this->checkoutSession->getLastRealOrder();
        if (!$order->getId()) {
            return null;
        }

        $items = [];
        foreach ($order->getAllVisibleItems() as $item) {
            $items[] = [
                'item_id' => $item->getSku(),
                'item_name' => $item->getName(),
                'price' => (float) $item->getPrice(),
                'quantity' => (int) $item->getQtyOrdered(),
                'discount' => abs((float) $item->getDiscountAmount()),
            ];
        }

        return [
            'transaction_id' => $order->getIncrementId(),
            'value' => (float) $order->getGrandTotal(),
            'currency' => $order->getOrderCurrencyCode(),
            'tax' => (float) $order->getTaxAmount(),
            'shipping' => (float) $order->getShippingAmount(),
            'coupon' => $order->getCouponCode() ?: '',
            'items' => $items,
        ];
    }
}
```

The PHTML template (`JSON_HEX_TAG | JSON_HEX_APOS` prevents XSS via malicious product names):

```php
<?php
$orderData = $block->getOrderData();
if ($orderData): ?>
<script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({ ecommerce: null });
    dataLayer.push({
        'event': 'purchase',
        'ecommerce': <?= json_encode($orderData, JSON_HEX_TAG | JSON_HEX_APOS) ?>
    });
</script>
<?php endif; ?>
```

## Full Page Cache and Tracking

Read cart and customer data with the `customer-data` library, which works whether or not the page came from cache:

```javascript
require([
    'Magento_Customer/js/customer-data'
], function (customerData) {
    'use strict';

    var cart = customerData.get('cart');
    cart.subscribe(function (data) {
        if (!data || !data.items || !data.items.length) {
            return;
        }
        var items = data.items.map(function (item) {
            return {
                'item_id': item.product_sku,
                'item_name': item.product_name,
                'price': parseFloat(item.product_price_value),
                'quantity': item.qty
            };
        });
        window.dataLayer = window.dataLayer || [];
        dataLayer.push({
            'event': 'cart_view',
            'ecommerce': {
                'value': parseFloat(data.subtotalAmount),
                'items': items
            }
        });
    });
});
```

This fires on initial load when section data is fetched and on every subsequent update, reading from the AJAX response regardless of FPC status. Non-personalized product data (SKU, name, base price) can live in cached HTML, but tier pricing and customer-group pricing must go through sections.

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| `RequireJS: Script error for: gtm-module` | RequireJS cannot resolve the module path | Verify the module name in `requirejs-config.js` maps to an existing file in `web/js/`. Check for typos in `map` or `paths`. |
| `Uncaught TypeError: Cannot read property 'getItems' of undefined` | Checkout quote data read before Knockout bindings initialize | Use `quote.getItems.subscribe(function(items) { ... })` instead of calling `quote.getItems()` directly. |
| `product.getFinalPrice() returns 0 for configurable products` | Configurable parents carry no price; pricing comes from the selected simple | Use `product.getMinimalPrice()` or get the price from the selected child via `getTypeInstance()->getUsedProducts()`. |
| `dataLayer is undefined in GTM preview mode` | The dataLayer init script loads after the GTM container | Move `window.dataLayer = window.dataLayer || [];` to a `<script>` in `<head>` before the GTM snippet. Use `before="-"` in layout XML. |
