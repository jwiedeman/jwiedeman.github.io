---
title: OpenCart
summary: A free PHP shopping cart that you host yourself. Small stores run it cheaply, at the price of doing their own updates and choosing extensions with care.
status: imported
---

OpenCart gives you a working store without monthly fees. You supply the hosting, the security updates and the extensions. It suits a small or medium store with someone technical to look after it. A merchant who wants to leave the server to somebody else should choose a hosted platform.

## Which version

Two lines are maintained side by side. In August 2026 both got a release: 3.0.5.1 and 4.1.0.4. A version 5 is in development.

Version 4 changed the code structure, so **extensions and themes for 3 do not run on 4**. Check that everything you depend on exists for a version before you pick it or upgrade.

## How it is built

Each page has a controller in `catalog/controller/` that collects data through models and hands it to a Twig template. There are two ways to change that without editing core files:

- **Events** run your code before or after a controller or template. They survive updates.
- **OCMOD** files search for text in the core files and replace it. They break when an update changes that text. vQmod is an older third-party tool that does the same.

Commercial themes such as Journal replace many templates and bring their own code settings. Look there first on a store that uses one.

## A data layer from events

To load a script, see [add scripts and tags](doc:opencart/setup/add-scripts). To give scripts data about the page or the order, write an extension that uses events. The PHP in this section is for OpenCart 3. Version 4 uses namespaces and other paths, so it needs changes there.

### Extension files

```
upload/
  admin/
    controller/extension/module/analytics.php
    language/en-gb/extension/module/analytics.php
    view/template/extension/module/analytics.twig
  catalog/
    controller/extension/module/analytics.php
    model/extension/module/analytics.php
```

Admin controller `admin/controller/extension/module/analytics.php`:

```php
<?php
class ControllerExtensionModuleAnalytics extends Controller {
    public function install() {
        $this->load->model('setting/event');

        $this->model_setting_event->addEvent(
            'module_analytics',
            'catalog/view/common/header/after',
            'extension/module/analytics/injectHeader'
        );

        $this->model_setting_event->addEvent(
            'module_analytics',
            'catalog/controller/checkout/success/before',
            'extension/module/analytics/captureOrder'
        );
    }

    public function uninstall() {
        $this->load->model('setting/event');
        $this->model_setting_event->deleteEventByCode('module_analytics');
    }
}
```

Catalog controller `catalog/controller/extension/module/analytics.php`:

```php
<?php
class ControllerExtensionModuleAnalytics extends Controller {

    public function injectHeader(&$route, &$data, &$output) {
        $dataLayer = $this->buildDataLayer();
        $pendingEvents = $this->getPendingEvents();

        $script = '<script>' . "\n";
        $script .= 'window.dataLayer = window.dataLayer || [];' . "\n";
        $script .= 'window.dataLayer.push(' . json_encode($dataLayer, JSON_HEX_TAG) . ');' . "\n";

        foreach ($pendingEvents as $event) {
            $script .= 'window.dataLayer.push(' . json_encode($event, JSON_HEX_TAG) . ');' . "\n";
        }

        $script .= '</script>' . "\n";

        // Right after <head>, so the data is there before any tag loads
        $output = str_replace('<head>', '<head>' . $script, $output);
    }

    private function buildDataLayer() {
        $route = isset($this->request->get['route']) ? $this->request->get['route'] : 'common/home';
        $data = [
            'pageType' => $route,
            'shopLanguage' => $this->config->get('config_language'),
            'shopCurrency' => $this->session->data['currency'],
        ];

        // Product page
        if ($route === 'product/product' && isset($this->request->get['product_id'])) {
            $this->load->model('catalog/product');
            $product_id = (int)$this->request->get['product_id'];
            $product = $this->model_catalog_product->getProduct($product_id);

            if ($product) {
                $data['productId'] = (string)$product['product_id'];
                $data['productName'] = $product['name'];
                $data['productPrice'] = (float)$this->tax->calculate(
                    $product['price'],
                    $product['tax_class_id'],
                    $this->config->get('config_tax')
                );
                $data['productModel'] = $product['model'];
                $data['productSku'] = $product['sku'] ?: $product['model'];

                $categories = $this->model_catalog_product->getCategories($product_id);
                if (!empty($categories)) {
                    $this->load->model('catalog/category');
                    $cat = $this->model_catalog_category->getCategory($categories[0]['category_id']);
                    $data['productCategory'] = $cat ? $cat['name'] : '';
                }

                $data['productManufacturer'] = $product['manufacturer'] ?? '';
            }
        }

        // Category page
        if ($route === 'product/category' && isset($this->request->get['path'])) {
            $this->load->model('catalog/category');
            $parts = explode('_', $this->request->get['path']);
            $category_id = (int)end($parts);
            $category = $this->model_catalog_category->getCategory($category_id);
            if ($category) {
                $data['categoryId'] = (string)$category_id;
                $data['categoryName'] = $category['name'];
            }
        }

        return $data;
    }

    private function getPendingEvents() {
        $events = [];
        if (isset($this->session->data['analytics_events'])) {
            $events = $this->session->data['analytics_events'];
            unset($this->session->data['analytics_events']);
        }
        return $events;
    }

    public function captureOrder(&$route, &$data) {
        if (!isset($this->session->data['order_id'])) {
            return;
        }

        $this->load->model('extension/module/analytics');
        $order_data = $this->model_extension_module_analytics->getOrderData(
            $this->session->data['order_id']
        );

        if ($order_data) {
            if (!isset($this->session->data['analytics_events'])) {
                $this->session->data['analytics_events'] = [];
            }
            $this->session->data['analytics_events'][] = $order_data;
        }
    }
}
```

### What it prints

The `buildDataLayer` method in the Events-based extension above handles page-level metadata. Here is what the output looks like on different page types.

On a product page:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  "pageType": "product/product",
  "shopLanguage": "en-gb",
  "shopCurrency": "USD",
  "productId": "42",
  "productName": "Wireless Bluetooth Headphones",
  "productPrice": 79.99,
  "productModel": "WBH-200",
  "productSku": "WBH-200",
  "productCategory": "Electronics",
  "productManufacturer": "AudioTech"
});
```

On a category page:

```javascript
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  "pageType": "product/category",
  "shopLanguage": "en-gb",
  "shopCurrency": "USD",
  "categoryId": "18",
  "categoryName": "Electronics"
});
```

### Add to cart

Adding to the cart is a background request made with jQuery, so no page loads and no PHP template runs. Listen for the request to finish. This works in versions 3 and 4:

```html
<script>
jQuery(document).on('ajaxSuccess', function (event, xhr, settings) {
  var url = settings.url || '';
  if (!/checkout\/cart[\/.]add/.test(url)) return;
  if (!xhr.responseJSON || !xhr.responseJSON.success) return;

  var sent = new URLSearchParams(typeof settings.data === 'string' ? settings.data : '');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'add_to_cart',
    product_id: sent.get('product_id'),
    quantity: Number(sent.get('quantity')) || 1
  });
});
</script>
```

It must come after jQuery in the page. The request holds the product number and quantity but no name or price. Scripts that patch `window.fetch` to catch this request never fire, because the store does not use `fetch`.

### Order data on the success page

The success page removes the order number from the session before it draws anything. `captureOrder` runs earlier and saves the order for the header to print. Its model, `catalog/model/extension/module/analytics.php`:

```php
<?php
class ModelExtensionModuleAnalytics extends Model {

    public function getOrderData($order_id) {
        $this->load->model('checkout/order');
        $order = $this->model_checkout_order->getOrder($order_id);

        if (!$order) {
            return null;
        }

        // Totals are stored in the default currency. Convert to the customer's.
        $rate = (float)$order['currency_value'];

        $order_products = $this->db->query(
            "SELECT op.*, p.sku, m.name AS manufacturer
             FROM `" . DB_PREFIX . "order_product` op
             LEFT JOIN `" . DB_PREFIX . "product` p ON p.product_id = op.product_id
             LEFT JOIN `" . DB_PREFIX . "manufacturer` m ON m.manufacturer_id = p.manufacturer_id
             WHERE op.order_id = " . (int)$order_id
        );

        $items = [];
        foreach ($order_products->rows as $product) {
            $items[] = [
                'item_id' => $product['sku'] ?: $product['model'],
                'item_name' => $product['name'],
                'price' => round($product['price'] * $rate, 2),
                'quantity' => (int)$product['quantity'],
                'item_brand' => $product['manufacturer'] ?: '',
            ];
        }

        $order_totals = $this->db->query(
            "SELECT * FROM `" . DB_PREFIX . "order_total`
             WHERE order_id = " . (int)$order_id
        );

        $shipping = 0;
        $tax = 0;
        foreach ($order_totals->rows as $total) {
            if ($total['code'] === 'shipping') {
                $shipping = (float)$total['value'];
            }
            if ($total['code'] === 'tax') {
                $tax += (float)$total['value'];
            }
        }

        return [
            'event' => 'purchase',
            'ecommerce' => [
                'transaction_id' => (string)$order_id,
                'value' => round($order['total'] * $rate, 2),
                'tax' => round($tax * $rate, 2),
                'shipping' => round($shipping * $rate, 2),
                'currency' => $order['currency_code'],
                'items' => $items,
            ],
        ];
    }
}
```

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| OCMOD not applying after upload | The modification cache is stale; OpenCart uses a virtual filesystem that must be refreshed | Go to Extensions > Modifications and click the blue Refresh button; then clear the theme cache in Dashboard |
| Events system handler not firing | The event code string does not match the registered event, or the extension is not installed | Verify the event is listed in the `oc_event` database table with `status = 1`; reinstall the extension if missing |
