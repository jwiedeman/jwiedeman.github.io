---
title: "Events not firing"
summary: "Start with the version. In osCommerce 4 most faults come from settings of the built-in modules. In 2.3, the Google Analytics module loads an outdated tag that cannot send to GA4."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleTagmanger.php
    quotes:
      - "if (Yii::$app->request->isAjax) return;"
      - "return false; // deprecated"
      - "if (Info::isAdmin() || ($Gt->module === FALSE))"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/tagmanger.php
    quotes:
      - "if (\\Yii::$app->response->getIsNotFound()) return;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/ModuleProvider.php
    quotes:
      - "createSetting($module->code, (string) $module->config[$module->code]['name'], serialize($module->config), $platform_id, $status);"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/product/buttons.tpl
    quotes:
      - "{if $after_add == 'popup'}"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "TEXT_AFTER_ADDED','admin/design','After added to cart'"
      - "TEXT_OPEN_CART_POPUP','admin/design','Open cart popup'"
      - "TEXT_GO_TO_CART','admin/design','Go to cart'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/controllers/CheckoutController.php
    quotes:
      - "GoogleTagmanger::setEvent('orderSuccess');"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/ecommerce.php
    quotes:
      - "if (!$this->isTrackingAdded($order->getOrderId())) {"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleCommerce.php
    quotes:
      - "if (array_key_exists('analytics', $this->installed_modules)) {"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/modules/header_tags/ht_google_analytics.php
    quotes:
      - ".google-analytics.com/ga.js"
      - "_gaq.push([\\'_addTrans\\',"
  - url: https://developers.google.com/analytics/legacy/universal-analytics
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/tree/master/includes/modules/header_tags
    quotes:
      - "ht_canonical.php"
      - "ht_outgoing.php"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/checkout_success.php
    quotes:
      - "order by date_purchased desc limit 1"
      - "if (!tep_session_is_registered('customer_id')) {"
order: 2
---

The general checks, from the Network panel to consent, are in [Events not firing](doc:concepts/tracking/events-not-firing). The causes below are particular to osCommerce. We found them in the code of version 4.14 and 2.3.4.1, not by running a shop.

## osCommerce 4

| You see | Likely cause |
|---|---|
| Nothing in one shop, all fine in another | Modules are installed for [each sales channel](#the-module-is-on-for-one-shop-only) |
| Nothing in the theme designer | The modules print nothing there.[^1] Test in the shop itself |
| Nothing on "not found" pages | The [Google modules skip them](doc:oscommerce/with/google-tag-manager#events)[^2] |
| `add_to_cart` arrives a page late, or never | [The cart opens in a popup](#add_to_cart-comes-late) |
| `remove_from_cart` is missing | The [old event format](doc:oscommerce/with/google-tag-manager#settings-that-matter) is on and breaks the script |
| `select_item` is missing | The shop has code for it that never runs[^1] |
| `begin_checkout` is too high | It is sent on [up to three pages](doc:oscommerce/with/google-tag-manager#events) |
| Purchases counted twice | [Two modules, or a reload](#purchases-are-doubled-or-missing) |
| A change in Tag Manager does not show | The shop serves [a saved copy](doc:oscommerce/with/google-tag-manager#published-changes-can-appear-late) |

### The module is on for one shop only

The page **[[fact:oscommerce#analytics_path]]** has a tab for every sales channel, and each stores its own modules and IDs.[^3] Check the tab of the shop you are looking at, and that the module is turned on as well as installed.

### add_to_cart comes late

The shop does not send `add_to_cart` from the button. It notes cart events in the session and prints them on the next full page. (The [old `addToCart`](doc:oscommerce/with/google-tag-manager#settings-that-matter) does come from the button.) Requests in the background print nothing.[^1]

The theme setting **After added to cart** decides how long that takes. With **Go to cart**, the event appears on the cart page at once. With **Open cart popup**, no new page loads, so the event waits.[^4][^5] If you need the popup, build your own trigger on the button and leave the shop's `add_to_cart` out of your tags, or you will count both.

### Purchases are doubled or missing

- **Doubled on every order.** The modules **ECommerce Tracking** and **Google Tag Manager** can both send a purchase. [Choose one](doc:oscommerce/with/google-analytics).
- **Doubled now and then.** The Tag Manager module sends the event each time the success page is opened.[^6] See [Duplicate events](doc:concepts/tracking/duplicate-events).
- **Missing when you test again.** ECommerce Tracking sends an order only once.[^7] Place a new test order rather than reloading.
- **Missing always.** ECommerce Tracking needs the Google Analytics module beside it.[^8]

## osCommerce 2 and Phoenix

Version 2.3 has a Google Analytics module of its own, which can look healthy in the admin and send nothing useful. It loads `ga.js` and uses `_gaq` commands,[^9] and Google closed that whole line of products on 1 July 2024.[^10] A `G-` ID in its field does not help. Turn the module off and [add a current tag](doc:oscommerce/setup/add-scripts). Phoenix no longer has the module at all.[^11]

You have to build shop events yourself. Two traps are waiting on `checkout_success.php`:

- **It does not know which order was just placed.** It loads the customer's latest order every time it is opened,[^12] so a purchase event printed there repeats on every visit. Remember the order IDs you have sent, in the session or the database.
- **It needs a signed-in customer.** Anyone else is sent to the cart.[^12] A shop with a guest checkout add-on may handle this differently, so test an order as a guest.
