---
title: "Google Analytics on osCommerce"
summary: "Two built-in osCommerce 4 modules together send GA4 page views and one purchase event per order. Product, cart and checkout events need the Tag Manager module."
applies_to: osCommerce 4
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/admin/includes/default_menu.xml
    quotes:
      - "BOX_HEADING_GOOGLE_ANALYTICS"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "BOX_HEADING_GOOGLE_ANALYTICS','admin/main','Analytics Tools'"
      - "BOX_HEADING_SEO','admin/main','SEO'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/ModuleProvider.php
    quotes:
      - "return $this->gsRepository->createSetting($module->code, (string) $module->config[$module->code]['name'], serialize($module->config), $platform_id, $status);"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleTagmanger.php
    quotes:
      - "'value' => (float)$_total,"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleCommerce.php
    quotes:
      - "if (array_key_exists('analytics', $this->installed_modules)) {"
      - "gtag('event', 'purchase', <?php echo json_encode($this->gtag); ?>);"
      - "'value' => (float)$_subtotal,"
      - "$_subtotal = number_format($totals['value_exc_vat'], 2, \".\", \"\");"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/analytics.php
    quotes:
      - "'comment' => 'Google Analytics 4 (gtag.js)'"
      - "'comment' => 'Universal Analytics (analytics.js)'"
      - "gtag('config', '$ga4_code');"
      - "if (\\Yii::$app->response->getIsNotFound())\n            return;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/ecommerce.php
    quotes:
      - "'name' => 'ECommerce Tracking'"
      - "'any' => 'API or JS Transaction'"
      - "if ($this->config[$this->code]['type']['selected'] == 'api' && strlen($fields['code'])>3) {"
      - "if (!$this->isTrackingAdded($order->getOrderId())) {"
      - "$this->saveTracking(['orders_id' => $order->getOrderId(), 'via' =>'js']);"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/GoogleEcommerceSS.php
    quotes:
      - "$google_collect_url = 'https://www.google-analytics.com/collect'"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - "Don't include shipping or tax"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/modules/header_tags/ht_google_analytics.php
    quotes:
      - ".google-analytics.com/ga.js"
---

osCommerce 4 has its Google modules under **[[fact:oscommerce#analytics_path]]**.[^1][^2] Each one is installed and configured separately for every sales channel.[^3] There are two ways to get GA4 working, and you should use only one of them.

| | Tag Manager module | Two Analytics modules |
|---|---|---|
| Page views | From your container | Yes |
| Product, cart and checkout events | Yes | No |
| Purchases | Yes, and again if the success page is reloaded | Yes, once per order |
| `value` of a purchase | Order total with tax and shipping[^4] | Subtotal without either[^5] |
| Consent setting | Yes | No |

Choose [Tag Manager](doc:oscommerce/with/google-tag-manager) if you want a funnel or need consent. Running both can count page views and orders twice.

## Page views and purchases without Tag Manager

1. Install **Google Analytics** and put your `G-` ID in the field labeled "Google Analytics 4 (gtag.js)".[^6]
2. Leave the "Universal Analytics" field at `UA-`. With an ID in it, the shop also loads a script for [a product that no longer exists](doc:universal-analytics).
3. Install **ECommerce Tracking** and turn it on. Leave its own `UA-` field alone and its type on **API or JS Transaction**.[^7]

The second module looks obsolete because it asks only for a `UA-` ID. It still does the work for GA4: when the Google Analytics module is active and has loaded the Google tag, it sends a `purchase` event with the order ID, items, tax and shipping from the success page.[^5] Do not choose **Force API (server side)** with an ID filled in. That sends the order to the old collection address instead.[^8]

We read this in the code of 4.14 and have not run it in a live shop, so place a test order and look for `purchase` in [DebugView](doc:google-analytics/troubleshoot/debugging).

## What the numbers mean

Revenue is the subtotal without tax and shipping, and item prices are without tax too.[^5] That is how Google defines `value`,[^9] but it will not match the order total in the admin.

The shop notes each order as tracked when it builds the success page, not when Google receives the event.[^7] This prevents repeats. It also means that an order lost to an ad blocker or a closed tab stays lost, because a second visit to the page sends nothing.

Neither module waits for consent. If you need that, block them with your consent tool or use Tag Manager.

Pages that answer "not found" carry no Google Analytics tag,[^6] so GA4 cannot show you broken links.

## Version 2

The Google Analytics module that comes with osCommerce 2.3 loads `ga.js`,[^10] two generations before GA4. Turn it off and [add the Google tag yourself](doc:oscommerce/setup/add-scripts).
