---
title: CS-Cart
summary: Self-hosted PHP store platform, with a Multi-Vendor edition for running a marketplace.
status: imported
---

CS-Cart is licensed store software written in PHP that you install on your own server. It comes as a single-seller store and as **Multi-Vendor**, for marketplaces where several sellers list products. It has been developed since 2005.

Multi-Vendor is the main reason to choose it: seller accounts, commissions and payouts come with the product. For an ordinary store, a hosted platform is less work.

How it works:

- **Smarty templates** (`.tpl` files) in `design/themes` print the storefront.
- The **layout editor** arranges blocks on each page type.
- **Add-ons** extend it. They attach to template hooks and PHP hooks, so core files stay unchanged. Google Analytics and Facebook pixel add-ons are included.
- Each page has a `dispatch` value, such as `products.view` or `checkout.checkout`, that names the controller and action.

For outside code, see [Add scripts and tags](doc:cs-cart/setup/add-scripts). The bundled [Google Analytics](doc:cs-cart/with/google-analytics) and [pixel](doc:cs-cart/with/meta-ads) add-ons cover only part of the buying journey.

## Data Layer Setup

Build the data layer from CS-Cart's Smarty template variables. Product, category, and cart data is available in the template context:

### Product Page

```smarty
{* design/themes/your_theme/templates/views/products/view.tpl *}
{if $product}
{literal}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'event': 'view_item',
    'ecommerce': {
      'items': [{
        'item_id': '{/literal}{$product.product_code}{literal}',
        'item_name': '{/literal}{$product.product|escape:"javascript"}{literal}',
        'price': {/literal}{$product.price}{literal},
        'item_brand': '{/literal}{$product.header_features.brand.value|default:""}{literal}',
        'item_category': '{/literal}{$product.main_category_name|escape:"javascript"|default:""}{literal}'
      }]
    }
  });
</script>
{/literal}
{/if}
```

### Category Page

```smarty
{* design/themes/your_theme/templates/views/categories/view.tpl *}
{if $category}
{literal}
<script>
  window.dataLayer = window.dataLayer || [];
  var items = [];
  {/literal}
  {foreach from=$products item=product name=products}
    items.push({lbrace}
      'item_id': '{$product.product_code}',
      'item_name': '{$product.product|escape:"javascript"}',
      'price': {$product.price},
      'item_list_name': '{$category.category|escape:"javascript"}',
      'index': {$smarty.foreach.products.index}
    {rbrace});
  {/foreach}
  {literal}
  dataLayer.push({
    'event': 'view_item_list',
    'ecommerce': {
      'item_list_name': '{/literal}{$category.category|escape:"javascript"}{literal}',
      'items': items
    }
  });
</script>
{/literal}
{/if}
```

## Ecommerce Event Tracking

### Add to Cart

CS-Cart uses AJAX for add-to-cart actions. Hook into the cart update via a PHP hook:

```php
// app/addons/my_analytics/func.php
function fn_my_analytics_add_to_cart(&$cart, $product_data, $auth) {
    foreach ($product_data as $key => $item) {
        $product = fn_get_product_data($item['product_id'], $auth);
        Tygh\Registry::set('runtime.analytics_events.' . $key, [
            'event' => 'add_to_cart',
            'item_id' => $product['product_code'],
            'item_name' => $product['product'],
            'price' => $product['price'],
            'quantity' => $item['amount'],
        ]);
    }
}
```

Then output queued events in the template:

```smarty
{* In mainbox.tpl or a hook template *}
{if $runtime.analytics_events}
{literal}<script>
  window.dataLayer = window.dataLayer || [];
{/literal}
{foreach from=$runtime.analytics_events item=evt}
  dataLayer.push({lbrace}
    'event': '{$evt.event}',
    'ecommerce': {lbrace}
      'items': [{lbrace}
        'item_id': '{$evt.item_id}',
        'item_name': '{$evt.item_name|escape:"javascript"}',
        'price': {$evt.price},
        'quantity': {$evt.quantity}
      {rbrace}]
    {rbrace}
  {rbrace});
{/foreach}
{literal}</script>{/literal}
{/if}
```

### Purchase Event

Track completed orders on the order confirmation page:

```php
// Hook: checkout_place_order (in func.php)
function fn_my_analytics_checkout_place_order(&$cart, &$auth, $action, &$order_id) {
    if ($order_id) {
        $order = fn_get_order_info($order_id);
        $items = [];
        foreach ($order['products'] as $p) {
            $items[] = [
                'item_id' => $p['product_code'],
                'item_name' => $p['product'],
                'price' => $p['price'],
                'quantity' => $p['amount'],
            ];
        }

        $_SESSION['analytics_purchase'] = [
            'transaction_id' => $order_id,
            'value' => $order['total'],
            'currency' => $order['secondary_currency'] ?? 'USD',
            'tax' => $order['tax_subtotal'],
            'shipping' => $order['shipping_cost'],
            'items' => $items,
        ];
    }
}
```

## Multi-Vendor Analytics

CS-Cart Multi-Vendor adds vendor data to every product and order. Include vendor attribution in the data layer for marketplace analytics:

```smarty
{if $product.company_id}
{literal}<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'vendor_id': '{/literal}{$product.company_id}{literal}',
    'vendor_name': '{/literal}{$product.company_name|escape:"javascript"}{literal}'
  });
</script>{/literal}
{/if}
```

For order confirmation, loop through order items and include vendor data per item to track marketplace commission and vendor performance:

```php
// In the purchase event handler
foreach ($order['products'] as $p) {
    $items[] = [
        'item_id' => $p['product_code'],
        'item_name' => $p['product'],
        'price' => $p['price'],
        'quantity' => $p['amount'],
        'item_brand' => fn_get_company_name($p['company_id']), // vendor name
    ];
}
```

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Smarty delimiters break JavaScript | `{` and `}` parsed as Smarty tags | Wrap JS in `{literal}...{/literal}` or use `{lbrace}`/`{rbrace}` |
| Product data empty in template | Accessing variables outside the correct template scope | Check which dispatch renders the template; product data is only in `products.view` |
| Add-on hooks not firing | Hook function name does not follow naming convention | Function must be `fn_{addon_id}_{hook_name}` exactly |
| Purchase event fires twice | Order confirmation page reloaded or back button pressed | Store a processed flag in the session and check before pushing |
| Multi-vendor data missing | Standard CS-Cart edition does not include vendor fields | Vendor data is only available in CS-Cart Multi-Vendor edition |
| Cached pages show stale data layer | CS-Cart full-page cache serves old template output | Disable caching on analytics-critical pages or use client-side API calls |
| Theme update overwrites templates | Custom templates in the theme directory replaced | Use template hooks or add-on templates that override without modifying core files |
| AJAX cart updates not tracked | Server-side hook fires but page does not refresh to show the script | Use JavaScript to listen for AJAX cart responses and push events client-side |
