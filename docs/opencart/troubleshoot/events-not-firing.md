---
title: "Events not firing"
summary: "Tracking faults that come from OpenCart itself: background cart requests, a success page that anyone can open, lost sessions after payment and the version 4 cookie banner."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/product/product.twig
    quotes:
      - "url: 'index.php?route=checkout/cart/add',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/product.twig
    quotes:
      - "$('#form-product').on('submit', function(e) { e.preventDefault(); $.ajax({ url: 'index.php?route=checkout/cart.add&language={{ language }}',"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/thumb.twig
    quotes:
      - "<form method=\"post\" data-oc-toggle=\"ajax\""
      - "<input type=\"hidden\" name=\"product_id\" value=\"{{ product_id }}\"/> <input type=\"hidden\" name=\"quantity\" value=\"{{ minimum }}\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/cart.php
    quotes:
      - "$json['success'] = sprintf($this->language->get('text_success')"
      - "$json['error']['option_' . $product_option['product_option_id']]"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/success.php
    quotes:
      - "if (isset($this->session->data['order_id'])) { $this->cart->clear(); unset($this->session->data['order_id']);"
      - "$this->document->setTitle($this->language->get('heading_title'));"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(0, 'config', 'config_session_samesite', 'Strict', 0)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/startup/session.php
    quotes:
      - "} else { $session_id = ''; } $session->start($session_id);"
      - "'samesite' => $this->config->get('session_samesite')"
      - "setcookie($this->config->get('session_name'), $session->getId(), $option);"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Send the cookie only for requests originating from the same site that set the cookie."
      - "The request is a top-level navigation"
      - "in particular, this excludes POST, PUT, and DELETE"
  - url: https://github.com/opencart/opencart/issues/13792
    quotes:
      - "The problem is with session \"samesite\". When you leave the site the session is gone."
      - "I lose the entire session"
      - "By changing the SameSite session from the Administration settings, everything worked correctly. You just have to choose None or Lax."
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/setting/setting.php
    quotes:
      - "$_['entry_session_samesite'] = 'Session Samesite Cookie';"
      - "$_['entry_cookie'] = 'Cookie Policy';"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/cart/cart.php
    quotes:
      - "`session_id` = '\" . $this->db->escape($this->session->getId()) . \"'"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/header.php
    quotes:
      - "if (!$this->config->get('config_cookie_id') || (isset($this->request->cookie['policy']) && $this->request->cookie['policy'])) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/javascript/common.js
    quotes:
      - "if (json['success']) { $('#cookie').fadeOut(400, function() { $('#cookie').remove();"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/cookie.php
    quotes:
      - "'expires' => time() + 60 * 60 * 24 * 365,"
      - "setcookie('policy', $agree, $option);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/checkout/confirm.php
    quotes:
      - "$this->session->data['order_id'] = $this->model_checkout_order->addOrder($order_data);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/view/template/sale/order.twig
    quotes:
      - "<option value=\"0\"{% if filter_order_status_id == '0' %} selected{% endif %}>{{ text_missing }}</option>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/admin/language/en-gb/sale/order.php
    quotes:
      - "$_['text_missing'] = 'Missing Orders';"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/javascript/common.js
    quotes:
      - "url: 'index.php?route=checkout/cart/add',"
order: 2
---

[Events not firing](doc:concepts/tracking/events-not-firing) covers causes that any site can have. The ones below are particular to OpenCart and were checked in the code of 3.0.5.1 and 4.1.0.4. Commercial themes replace many templates, so test on the default theme when something here does not fit.

## The tag is missing from the page

View the page source in a private window and search for the tag.

| You see | Likely cause |
|---|---|
| Missing everywhere, version 4 | [The cookie banner](#the-cookie-banner-in-version-4) has not been accepted, or an [OCMOD extension overrides your template](doc:opencart/setup/add-scripts#theme-editor-or-ocmod) |
| Missing after a theme change | It was in the old theme's templates |
| There twice | [Two installations at once](doc:opencart/with/google-analytics#double-counting) |

## Add to cart

Adding to the cart loads no page. The product page sends a background request with jQuery,[^1][^2] and so do the buttons in product lists.[^3][^18] A trigger that waits for a cart page never fires, and one that counts clicks also counts failures, such as a missing size.[^4]

Listen for the answer instead. The same code fits both versions. It has to come after jQuery in the page, and we have not run it on a live store:

```html
<script>
jQuery(document).on('ajaxSuccess', function (event, xhr, settings) {
  if (!/checkout\/cart[\/.]add/.test(settings.url || '')) return;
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

The request carries the product number and the quantity, but no name or price. Scripts that watch `window.fetch` see nothing here.

## Purchases counted too often

The success page checks for an order only to empty the cart. Without one it still appears, with the same title and text.[^5] A reload, a bookmark or a curious visitor therefore counts as a sale if your trigger is just the page address.

Fire on order data, not on the page. [The sample extension](doc:opencart/setup/add-scripts#order-data-on-the-success-page) prints it once per order.

## Version 4 loses the session on the way back from payment

Version 4 sets its session cookie to `SameSite=Strict` by default.[^6][^7] A browser then leaves the cookie out when the visitor arrives from another site,[^8] and a payment provider's page is another site. OpenCart sees a stranger, starts an empty session and overwrites the old cookie.[^7]

The result is a paid order with no purchase event, a cart that is still full, and a customer who appears to be signed out. A payment developer reported the lost session in the project's tracker, a contributor named the cookie setting as the cause, and changing it to Lax or None fixed it.[^9]

1. Go to **System → Settings**, edit your store and open the **Server** tab.
2. Change **Session Samesite Cookie**[^10] to **Lax**.
3. Place a real test order through each off-site payment method.

Lax sends the cookie when the visitor follows a link or a redirect back, but not when the provider returns them with a POST form.[^8] For such a provider, the extension has to handle the return itself.

The same default also affects marketing. A guest's cart hangs on the session,[^11] so somebody who fills a cart, leaves, and returns through an ad or an email link finds it empty. That follows from the code; we have not measured how often it happens.

## The cookie banner in version 4

If a page is set under **Cookie Policy**,[^10] Analytics extensions are printed only when the visitor has agreed.[^12] Three effects surprise people:

- Clicking agree does not load the tag. It only removes the banner,[^13] so tracking starts on the next page and the landing page is never counted.
- The answer is kept for a year,[^14] so a refusal is too. Delete the `policy` cookie before you test again.
- Code in the Theme Editor ignores the banner completely.

## Orders in the admin that no tool counted

OpenCart writes the order when the customer reaches the confirmation step, before payment.[^15] Orders that were never paid have no status, and the order list shows them only under the filter **Missing Orders**.[^16][^17] Leave them out when you compare the store with your analytics.

If a missing order was in fact paid, look at the payment extension. The provider's notice did not reach the store.
