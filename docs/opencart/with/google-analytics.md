---
title: "Google Analytics on OpenCart"
summary: "OpenCart 3's bundled extension only prints the code you paste, and OpenCart 4 has none. Neither sends store events."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/extension/analytics/google.php
    quotes:
      - "return html_entity_decode($this->config->get('analytics_google_code'), ENT_QUOTES, 'UTF-8');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/extension/opencart/install.json
    quotes:
      - "This extension contains all the default extensions for modules, currencies, payment methods, shipping methods, anti-fraud, themes, order totals and reports."
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/common/header.php
    quotes:
      - "if ($this->config->get('analytics_' . $analytic['code'] . '_status')) {"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/controller/common/header.php
    quotes:
      - "if (!$this->config->get('config_cookie_id') || (isset($this->request->cookie['policy']) && $this->request->cookie['policy'])) {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/success.php
    quotes:
      - "unset($this->session->data['order_id']);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/checkout/confirm.php
    quotes:
      - "$order_data['currency_code'] = $this->session->data['currency'];"
      - "$order_data['currency_value'] = $this->currency->getValue($this->session->data['currency']);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/system/library/cart/currency.php
    quotes:
      - "$amount = $value ? (float)$number * $value : (float)$number;"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/javascript/common.js
    quotes:
      - "if (json['success']) { $('#cookie').fadeOut(400, function() { $('#cookie').remove();"
---

The name "Google Analytics" in OpenCart 3's extension list suggests more than it does.

| | OpenCart 3 | OpenCart 4 |
|---|---|---|
| Bundled extension | Yes[^1] | No.[^2] Install a third-party one |
| What it wants | The whole Google tag snippet, not the measurement ID | Depends on the extension |
| Product, cart and purchase events | None | Depends on the extension |
| Waits for the cookie banner | No[^3] | Yes, if a cookie policy page is set[^4] |

The version 3 box prints your text exactly as typed.[^1] If you paste only the `G-` ID, it lands in the page as text and nothing is measured. The steps are on [add scripts and tags](doc:opencart/setup/add-scripts).

## Store events

You need an extension that names the events it sends, or your own code. Before choosing one, check that it states support for your exact version, because extensions for 3 [do not carry over to 4](doc:opencart#versions-3-and-4-are-both-alive).

Two details of OpenCart decide whether purchases come out right:

- The success page clears the order number from the session before it is drawn.[^5] Code that looks for it in the template finds nothing. [The sample extension](doc:opencart/setup/add-scripts#order-data-on-the-success-page) saves it earlier and pushes a `purchase` to the data layer for Google Tag Manager. With the plain Google tag, send [a `gtag` purchase call](doc:google-analytics/setup/ecommerce#purchase) instead, placed after the tag's own snippet.
- An order stores the customer's currency code and exchange rate[^6] beside amounts in the store's default currency. OpenCart multiplies by that rate whenever it shows a price.[^7] An extension that sends the raw total with the customer's currency reports the wrong revenue. Test with an order in a second currency, not only the default one.

## Fewer visits after moving to version 4

With a cookie policy page set, version 4 prints Analytics extensions only once the visitor has agreed.[^4] Visitors who ignore the banner are never counted.

Visitors who agree lose something too. The button only removes the banner,[^8] so the tag first loads on the next page. The landing page goes unmeasured, and with it any `utm_` parameters in its address, so the visit can lose its campaign. If that matters, use a banner that works with [consent mode](doc:google-analytics/setup/consent) and leave **Cookie Policy** unset, so that two banners do not compete.

## Double counting

The usual pair is the bundled box plus a marketplace extension, or either one plus a snippet left in the header template. Search the page source for the measurement ID and keep one copy.
