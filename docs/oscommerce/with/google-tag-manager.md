---
title: "Google Tag Manager on osCommerce"
summary: "The osCommerce 4 module adds the container and GA4 ecommerce events. Turn the old format off, or removals from the cart are lost, and expect repeated checkout events."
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
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/tagmanger.php
    quotes:
      - "'name' => 'collect_measuring', 'value' => '1',"
      - "LEGACY DATALAYER format."
      - "'name' => 'collect_measuring_ga4', 'value' => '1',"
      - "'name' => 'auto_update', 'value' => '1',"
      - "'name' => 'consent_mode', 'value' => '0',"
      - "In Debug mode it will be used remote GTM script"
      - "if ($this->config[$this->code]['fields'][3]['value']){\n            return $remoteScriptPath;"
      - "//refresh each 15 min"
      - "$localScriptPath = $this->getGTM($gtm_code, $parent);"
      - "if(localStorage.getItem('consentMode') === null){\n    gtag('consent', 'default', {"
      - "<label><input id=\"consent-marketing\" type=\"checkbox\" value=\"Marketing\" checked>Marketing</label>"
      - "<h3>Cookie settings</h3>"
      - "localStorage.setItem('consentMode', JSON.stringify(consentMode));"
      - "if (\\Yii::$app->response->getIsNotFound()) return;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleTagmanger.php
    quotes:
      - "\"event\" => \"add_to_cart\","
      - "\"event\": \"addToCart\","
      - "\"event\" => \"remove_from_cart\","
      - "\"remove\": {\n                                \"products\": ' . $list . '\n                            }\n                    }');"
      - "\"event\" => \"view_item_list\","
      - "\"event\" => \"view_item\",\n                            \"currency\" => $currency,"
      - "($pageCategory == 'cart'?\"view_cart\":'begin_checkout')"
      - "\"event\" => \"purchase\","
      - "\"item_model\" => \"{$product['model']}\","
      - "\"item_id\" => \"{$product['id']}\","
      - "'value' => $_total,"
      - "$_total = $cart->show_total();"
      - "'value' => (float)$_total,"
      - "return false; // deprecated"
      - "if (Yii::$app->request->isAjax) return;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/listing-product/element/buyButton.tpl
    quotes:
      - "GoogleTagmanger::onclickAddToCart($product.products_id"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/product/buttons.tpl
    quotes:
      - "GoogleTagmanger::onclickAddToCart($products_id, '$(\"#qty\").val()')"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/.htaccess
    quotes:
      - "ExpiresByType application/javascript \"access 1 month\""
      - "ExpiresDefault \"access 2 days\""
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/Info.php
    quotes:
      - "$url .= '?' . self::themeSetting('theme_version', 'hide');"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/controllers/CheckoutController.php
    quotes:
      - "GoogleTagmanger::setEvent('orderStep1');"
      - "GoogleTagmanger::setEvent('orderStep2');"
      - "GoogleTagmanger::setEvent('orderStep3');"
      - "GoogleTagmanger::setEvent('orderSuccess');"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/classes/shopping_cart.php
    quotes:
      - "GoogleTagmanger::setEvent('addToCart');"
      - "GoogleTagmanger::setEvent('removeFromCart');"
---

osCommerce 4 has a **Google Tag Manager** module under **[[fact:oscommerce#analytics_path]]**.[^1][^2] Install it for each sales channel that needs it, turn it on, and enter the `GTM-` ID. Do not paste the container into the theme as well.

This page describes the public code of version 4.14. We read the code and did not run a shop, so check each event in [preview mode](doc:google-tag-manager/use/preview).

## Settings that matter

| Setting | What it does | Default[^3] | Advice |
|---|---|---|---|
| `collect_measuring` | Sends events in the **old** Universal Analytics format | On | Turn off |
| `collect_measuring_ga4` | Sends events in GA4 format | On | Leave on |
| `auto_update` | Loads the container from Google instead of a saved copy | On | Leave on |
| `consent_mode` | Sets Google consent to denied and shows a cookie banner | Off | See [below](#the-consent-banner) |

The old format does harm. With both formats on, each cart action puts two events in the data layer, such as `addToCart` and `add_to_cart`. Worse, the old version of the "removed from cart" event is missing a closing brace. It is printed in the same script as the new one, so the browser rejects both and `remove_from_cart` never arrives.[^4]

Turning the setting off does not silence it everywhere. The buy buttons in product lists and on the product page still push the old `addToCart` when they are clicked.[^5][^6] Build triggers on the GA4 names only.

## Published changes can appear late

With `auto_update` off, the shop saves the container as `gtm_GTM-XXXXXXX.js` in the theme's `js` folder and serves that copy. When a page is viewed and the copy is over 15 minutes old, the shop fetches a new one.[^3]

Browsers then keep it for longer. The `.htaccess` file that comes with the shop lets them store JavaScript for a month, or two days, depending on the type the server gives the file.[^7] The address of the copy changes only with the theme's version number,[^8] not when you publish. A returning visitor can therefore run an old container for days or even weeks.

So leave `auto_update` on. The `debug_mode` setting says that it loads Google's script,[^3] but nothing in the code reads it. To see which copy a page uses, look at the address of the container script in the Network panel.

## Events

| Event | Sent when | Watch for |
|---|---|---|
| `view_item_list` | A page with a product list loads | |
| `view_item` | A product page loads | `currency` is outside the `ecommerce` object |
| `add_to_cart` | The next full page load after adding | `value` is the total of the whole cart |
| `remove_from_cart` | The next full page load after removing | Lost while the old format is on |
| `view_cart` | The cart page loads | |
| `begin_checkout` | The checkout sign-in, checkout and confirmation pages load[^9] | Up to three per order |
| `purchase` | The success page loads | Sent again on reload; `value` includes tax and shipping |

The names and values come from one file.[^4] It also contains `select_item`, but the script that would trigger it has been switched off, so do not wait for that event.

- **IDs.** `item_id` is the product ID, and the model number (SKU) is in `item_model`.[^4] If your Merchant Center feed uses model numbers, map `item_model` in the tag, or the products will not match.
- **Cart events wait.** They are stored in the visitor's session and printed on a later page.[^10][^4] If the shop opens the cart in a popup, that can be a while, and a visitor who leaves first is never counted.
- **Checkout starts.** Count users or sessions with `begin_checkout`, not events.
- **Purchases.** Pass `transaction_id` so that Google can drop repeats, and see [Duplicate events](doc:concepts/tracking/duplicate-events) for the other tools.

Pages that return "not found" do not load the container,[^3] so you cannot use it to track 404 errors.

## The consent banner

With `consent_mode` on, everything starts as denied until the visitor answers, and the answer is kept in the browser's local storage.[^3] The banner starts with every category ticked, and its English text is written into the code, so you cannot translate it in the admin. Under EU law a box that is already ticked is [not consent](doc:concepts/consent-and-privacy/cookie-consent).

If either is a problem, turn the setting off and use another consent tool. Its script can go in the [theme's JavaScript box](doc:oscommerce/setup/add-scripts), which runs before the container.
