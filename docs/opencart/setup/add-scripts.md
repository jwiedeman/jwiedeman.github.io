---
title: "Add scripts and tags"
summary: "OpenCart 3 ships an analytics extension whose box takes any head code. OpenCart 4 does not, so use the Theme Editor or an extension."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/controller/common/footer.php
    quotes:
      - "$data['text_version'] = sprintf($this->language->get('text_version'), VERSION);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/extension/analytics/google.php
    quotes:
      - "return html_entity_decode($this->config->get('analytics_google_code'), ENT_QUOTES, 'UTF-8');"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/common/header.twig
    quotes:
      - "{% for analytic in analytics %} {{ analytic }} {% endfor %} </head>"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/controller/extension/extension/analytics.php
    quotes:
      - "'&store_id=' . $store['store_id'], true)"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/view/template/extension/analytics/google.twig
    quotes:
      - "<textarea name=\"analytics_google_code\""
      - "<select name=\"analytics_google_status\""
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/extension/analytics.php
    quotes:
      - "$_['heading_title'] = 'Analytics';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/common/header.twig
    quotes:
      - "{% for analytic in analytics %} {{ analytic }} {% endfor %} </head>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/extension/opencart/install.json
    quotes:
      - "This extension contains all the default extensions for modules, currencies, payment methods, shipping methods, anti-fraud, themes, order totals and reports."
  - url: https://docs.opencart.com/design/theme-editor.md
    quotes:
      - "Theme Editor overrides are stored in the database, not as physical"
      - "Disabled overrides are ignored and the original template is used"
      - "the override's code is used instead of the file content"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/event/theme.php
    quotes:
      - "$code = html_entity_decode($theme_info['code'], ENT_QUOTES, 'UTF-8');"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/template/twig.php
    quotes:
      - "if (!$code) { $file = DIR_TEMPLATE . $filename . '.twig';"
      - "'auto_reload' => true,"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/modification.xml
    quotes:
      - "<file path=\"system/library/template/twig.php\">"
      - "$code = file_get_contents(DIR_MODIFICATION . 'catalog/view/theme/' . $filename . '.twig');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/config/catalog.php
    quotes:
      - "0 => 'event/modification.view', 500 => 'event/theme',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/event/modification.php
    quotes:
      - "$route = 'extension/ocmod/' . $route;"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/model/design/theme.php
    quotes:
      - "AND `route` = '\" . $this->db->escape((string)$route) . \"' AND `status` = '1'\""
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/checkout.php
    quotes:
      - "$data['header'] = $this->load->controller('common/header');"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/success.php
    quotes:
      - "unset($this->session->data['order_id']);"
      - "$data['header'] = $this->load->controller('common/header');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/success.php
    quotes:
      - "unset($this->session->data['order_id']);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/admin/model/setting/event.php
    quotes:
      - "public function addEvent($code, $trigger, $action, $status = 1, $sort_order = 0) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/confirm.php
    quotes:
      - "$order_data['currency_value'] = $this->currency->getValue($this->session->data['currency']);"
      - "$order_data['total'] = $total_data['total'];"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cart/currency.php
    quotes:
      - "$amount = $value ? (float)$number * $value : (float)$number;"
  - url: https://docs.opencart.com/developer-guide/events.md
    quotes:
      - "extension/test_module/catalog/controller/events.php"
      - "catalog/controller/checkout/cart.add/after"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/model/setting/event.php
    quotes:
      - "public function addEvent(array $data): int {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/model/checkout/order.php
    quotes:
      - "$order_data['products'] = $this->getProducts($order_id);"
      - "$order_data['totals'] = $this->getTotals($order_id);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/setting/setting.php
    quotes:
      - "$_['entry_cookie'] = 'Cookie Policy';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/header.php
    quotes:
      - "if (!$this->config->get('config_cookie_id') || (isset($this->request->cookie['policy']) && $this->request->cookie['policy'])) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/marketplace/modification.php
    quotes:
      - "Whenever you enable / disable or delete a modification you need to click the refresh button to rebuild your modification cache!"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/template/twig.php
    quotes:
      - "'auto_reload' => true,"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/failure.php
    quotes:
      - "$this->response->setOutput($this->load->view('common/success', $data));"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/failure.php
    quotes:
      - "$this->response->setOutput($this->load->view('common/success', $data));"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/account/logout.php
    quotes:
      - "$this->response->setOutput($this->load->view('common/success', $data));"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/account/logout.php
    quotes:
      - "$this->response->setOutput($this->load->view('common/success', $data));"
order: 1
---

Versions 3 and 4 differ here. The version number is at the bottom of every admin page.[^1]

## OpenCart 3: the analytics extension

The bundled **Google Analytics** extension is a plain text box. It prints whatever you paste, unchanged,[^2] just before `</head>`,[^3] so it works for any script.

1. Go to **Extensions → Extensions** and choose the type **Analytics**.
2. Install **Google Analytics**, then click edit next to your store. Each store in a multi-store setup has its own box.[^4]
3. Paste the code, set **Status** to **Enabled** and save.[^5]

```html
<script async src="https://example.com/tag.js"></script>
```

Several scripts can share the box, one after another.

## OpenCart 4: the Theme Editor

Version 4 kept the Analytics extension type[^6] and its place in the header,[^7] but the extensions that come with it do not include one.[^8] Install one from the marketplace, or edit the header:

1. Go to **[[fact:opencart#theme_editor_path]]** and add an entry.
2. Choose the store and the template `common/header`.
3. Paste the code just above `</head>`, leave **Status** on and save.

The Theme Editor also exists in version 3. In both, it saves a copy of the template in the database and uses that **instead of the file**.[^9][^10] After an update, the store keeps showing your old copy and misses any fix to the original. Note what you changed, and redo it after each update.

To put code at the end of the body, edit `common/footer` in the same way.

## Theme Editor or OCMOD

If an OCMOD extension changes the same template as your Theme Editor copy, one of the two silently does nothing. This follows from the code of 3.0.5.1 and 4.1.0.4:

| Version | What wins | Why |
|---|---|---|
| 3 | Your Theme Editor copy | The modified file is read only when there is no saved copy[^11][^12] |
| 4.1 | The OCMOD version | The template is renamed to `extension/ocmod/...` first,[^13][^14] so the lookup for a saved copy[^15] finds nothing |

So on version 4, a tag you placed in `common/header` can vanish on the day somebody installs an OCMOD extension that touches the header. Put the tag in an Analytics extension if you use OCMOD at all.

## One page or one template

Choose another template in the Theme Editor, such as `product/product`. The header is shared, so code for a single page belongs in that page's own template.

**Do not put a purchase tag in `common/success`.** Despite its name, that template also draws the page for a failed payment[^29][^30] and the one after logging out.[^31][^32] Use [order data](#order-data-on-the-success-page) instead.

## Checkout

Nothing is locked. Checkout and the success page load the same header as the rest of the store,[^16][^17] so a site-wide script runs there too. Be deliberate about that: chat widgets and session recorders on the checkout page can see personal data.

## Order data on the success page

By the time the success page is drawn, OpenCart has removed the order number from the session.[^17][^18] A script in the template cannot read the order. An event handler that runs earlier has to save it.

This is a complete extension for version 3. We checked it against the code of 3.0.5.1 but did not run it on a store, so try it on a copy first. `admin/controller/extension/module/order_data.php` registers two events:[^19]

```php
<?php
class ControllerExtensionModuleOrderData extends Controller {
    public function install() {
        $this->load->model('setting/event');
        $this->model_setting_event->addEvent('order_data', 'catalog/controller/checkout/success/before', 'extension/module/order_data/capture');
        $this->model_setting_event->addEvent('order_data', 'catalog/view/common/header/after', 'extension/module/order_data/output');
    }

    public function uninstall() {
        $this->load->model('setting/event');
        $this->model_setting_event->deleteEventByCode('order_data');
    }
}
```

`catalog/controller/extension/module/order_data.php` remembers the order and prints it once:

```php
<?php
class ControllerExtensionModuleOrderData extends Controller {
    public function capture(&$route, &$data) {
        if (isset($this->session->data['order_id'])) {
            $this->session->data['order_data_id'] = (int)$this->session->data['order_id'];
        }
    }

    public function output(&$route, &$data, &$output) {
        if (empty($this->session->data['order_data_id'])) {
            return;
        }

        $id = $this->session->data['order_data_id'];
        unset($this->session->data['order_data_id']);

        $this->load->model('checkout/order');
        $order = $this->model_checkout_order->getOrder($id);

        if (!$order) {
            return;
        }

        // Amounts are stored in the default currency. Convert them to the customer's.
        $code = $order['currency_code'];
        $rate = (float)$order['currency_value'];

        $sum = array('tax' => 0, 'shipping' => 0);
        foreach ($this->model_checkout_order->getOrderTotals($id) as $row) {
            if (isset($sum[$row['code']])) {
                $sum[$row['code']] += (float)$row['value'];
            }
        }

        $items = array();
        foreach ($this->model_checkout_order->getOrderProducts($id) as $row) {
            $items[] = array(
                'item_id'   => $row['product_id'],
                'item_name' => html_entity_decode($row['name'], ENT_QUOTES, 'UTF-8'),
                'price'     => $this->currency->format($row['price'], $code, $rate, false),
                'quantity'  => (int)$row['quantity']
            );
        }

        $event = array(
            'event'     => 'purchase',
            'ecommerce' => array(
                'transaction_id' => (string)$id,
                'currency'       => $code,
                'value'          => $this->currency->format($order['total'], $code, $rate, false),
                'tax'            => $this->currency->format($sum['tax'], $code, $rate, false),
                'shipping'       => $this->currency->format($sum['shipping'], $code, $rate, false),
                'items'          => $items
            )
        );

        $script = '<script>window.dataLayer = window.dataLayer || []; dataLayer.push(' . json_encode($event, JSON_HEX_TAG) . ');</script>';
        $output = str_replace('<head>', '<head>' . $script, $output);
    }
}
```

`admin/language/en-gb/extension/module/order_data.php` gives the module its name in the list:

```php
<?php
$_['heading_title'] = 'Order data';
```

Upload the three files, then install the module under **Extensions → Extensions → Modules**. It has no settings page, so the edit button leads nowhere.

Know what it sends. `value` is the order total with tax and shipping, while [Google's definition](doc:google-analytics/setup/ecommerce#purchase) leaves both out. It also does not check the payment status, because some providers confirm only after the customer is back.

The currency step matters. The order keeps its total next to the exchange rate the customer saw,[^20] and OpenCart multiplies the two whenever it shows a price.[^21] The raw total with the customer's currency code is the wrong revenue.

Version 4 needs its own build. The files live in `extension/<name>/`, classes have namespaces, methods follow a dot,[^22] `addEvent` takes one array,[^23] and `getOrder` already includes `products` and `totals`.[^24]

## Cookie banner in version 4

If a page is chosen under **Cookie Policy** in the store settings,[^25] version 4 loads Analytics extensions only after the visitor agrees.[^26] Code added with the Theme Editor ignores that choice, so you have to gate it yourself. The effect on your numbers is under [events not firing](doc:opencart/troubleshoot/events-not-firing#the-cookie-banner-in-version-4).

## When a change does not show

After installing, disabling or removing an OCMOD extension, press refresh on the **Modifications** page under **Extensions**. Its changed copies are rebuilt only then.[^27] Clearing the theme cache is seldom the cure, because both versions compare a template with its cached copy on every page load.[^11][^28] A CDN or a page cache from your host needs its own purge.
