---
title: Events not firing
summary: "Events that arrive for some visitors, pages or orders only usually trace back to a PrestaShop setting that skips the module without an error."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/Hook.php
    quotes:
      - '// If we are in the installation phase OR the hook is disabled, it won''t be executed'
      - '// The merchant can exclude certain hooks from certain controllers'
      - '''mg.id_shop = '' . ((int) $shop->id) . (count($groups) ? '' AND mg.`id_group` IN ('''
      - '$groups = [ (int) Configuration::get(''PS_UNIDENTIFIED_GROUP''), ];'
      - '$sql->where(''hm.`id_shop` = '' . (int) $shop->id);'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Resources/views/Admin/Improve/Design/positions.html.twig
    quotes:
      - '<input class="switch-input-md hook-switch-action"'
      - 'aria-label="{{ ''Edit''|trans({}, ''Admin.Actions'') }}"'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/admin-dev/themes/default/template/controllers/modules_positions/form.tpl
    quotes:
      - '{l s=''Exceptions'' d=''Admin.Design.Feature''}'
      - 'Please specify the files for which you do not want the module to be displayed.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/controllers/admin/AdminGroupsController.php
    quotes:
      - '''label'' => $this->trans(''Modules authorization'', [], ''Admin.Shopparameters.Feature''),'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<wording>Positions</wording>'
      - '<wording>Customer Settings</wording>'
      - '<wording>Groups</wording>'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/update/update-from-the-back-office/
    quotes:
      - 'this option allows you to deactivate all modules installed after the creation of your store and therefore qualified as “non-native”.'
      - 'which is why we recommend that you disable them (set to “yes” by default)'
  - url: https://devdocs.prestashop-project.org/9/basics/keeping-up-to-date/update/post-update-checklist/
    quotes:
      - 'incompatible ones with PrestaShop %version% have been uninstalled'
      - 're-enable the modules that have been disabled to prevent any compatibility issue'
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displaybeforebodyclosingtag/
    quotes:
      - '{hook h=''displayBeforeBodyClosingTag''}'
      - 'themes/hummingbird/templates/layouts/layout-both-columns.tpl'
  - url: https://github.com/PrestaShop/ps_googleanalytics/blob/v6.1.0/classes/Hook/HookDisplayBeforeBodyClosingTag.php
    quotes:
      - '// Flush events stored in data storage from previous pages'
  - url: https://devdocs.prestashop-project.org/9/themes/reference/javascript-events/
    quotes:
      - 'After a cart action (add, remove, quantity change, voucher) triggers an AJAX update'
      - 'After a product listing page is updated via AJAX (filter, sort, paginate)'
      - 'After the product combination AJAX call completes and the DOM has been updated'
      - 'When a quick-view link is clicked on a product listing card'
      - 'When the user navigates between checkout steps'
      - 'prestashop.on() and prestashop.emit() are not available until the theme''s theme.js has executed.'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/controllers/front/OrderConfirmationController.php
    quotes:
      - 'return Hook::exec(''displayOrderConfirmation'', [''order'' => $order]);'
      - '// If logged in guest we clear the cookie for security reasons'
      - 'If the key from the URL doesn''t match the one in database, we redirect to "page not found".'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/controller/FrontController.php
    quotes:
      - '''HOOK_MAINTENANCE'' => Hook::exec(''displayMaintenance''),'
      - 'header(''HTTP/1.1 503 Service Unavailable'');'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/assets/CccReducer.php
    quotes:
      - 'if ('''' === $js[''attribute''] && ''local'' === $js[''server'']) {'
      - 'if (!$this->filesystem->exists($destinationPath)) { JsMinifier::minify($files, $destinationPath);'
      - 'return substr(sha1(implode(''|'', $files)), 0, 6);'
  - url: https://github.com/PrestaShop/ps_onepagecheckout/blob/v0.6.7/README.md
    quotes:
      - 'It is not production-ready and should not be used in live environments.'
  - url: https://build.prestashop-project.org/news/2026/prestashop-9-2-0-available/
    quotes:
      - 'they can switch between the one-page and the four-page checkout from the back office'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/classes/PaymentModule.php
    quotes:
      - 'Hook::exec(''actionValidateOrder'', ['
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/src/PrestaShopBundle/Form/Admin/Configure/ShopParameters/General/MaintenanceType.php
    quotes:
      - '''Enable store for logged-in employees'''
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/src/js/constants/events-map.ts
    quotes:
      - 'clickQuickview: ''clickQuickview'','
order: 2
---

Start with a question: does the tag fail for everyone, or only for some visitors, pages or orders? The general method is in [events not firing](doc:concepts/tracking/events-not-firing). This page covers what is particular to PrestaShop, read from version 9.2.2.

| Symptom | Look at |
|---|---|
| Stopped after an update | Modules turned off by the update |
| Works logged out, not logged in, or the reverse | Customer group permissions |
| Missing on one type of page | Hook exceptions, or a hook the theme lacks |
| Missing in one store of several | The module or its hooks are not enabled for that store |
| Page views arrive, cart and filter events do not | Page parts updated without a reload |
| Some purchases missing | The confirmation page |

## The module is switched off without an error

PrestaShop leaves a module out of the page silently in these cases:[^1]

- **The visitor's customer group may not use it.** PrestaShop has separate groups for visitors, guests and customers, and each has a list of allowed modules. Open **Shop Parameters > Customer Settings > Groups**,[^5] edit each group and check **Modules authorization**.[^4] A module blocked for customers disappears the moment someone logs in, often in the middle of checkout.
- **The page is an exception.** In **Design > Positions**,[^5] find the hook, edit the module's entry[^2] and look at **Exceptions**. Pages listed there do not get the module.[^3]
- **The hook itself is off.** Every hook on the Positions page has its own switch.[^2]
- **The store is not included.** In multistore, each module is attached to hooks per store.[^1]

**Updates turn tracking modules off.** The Update Assistant has an option to deactivate non-native modules, meaning everything installed after the shop was created. It is set to yes by default.[^6] After an update, open the Module Manager and turn them back on. A module that does not support the new version is uninstalled instead.[^7]

## The theme lacks the hook

`displayHeader` works in any normal theme, so the base tag loads and page views look healthy. The hook before `</body>` is printed by the theme's own template.[^8] A bought theme may have dropped it. The official Google Analytics module prints its list, cart, checkout and stored events there,[^9] so losing it means page views without list, cart page and checkout events.

Search the theme's `templates` folder for `displayBeforeBodyClosingTag`. If it is missing, add it to the layout file in a [child theme](doc:prestashop/setup/add-scripts#with-a-child-theme).

## The page changed without reloading

Several shopping actions update the page in place. The theme announces them as events on a JavaScript object called `prestashop`:[^10]

| Event | When |
|---|---|
| `updateCart` | A product is added or removed, or its quantity changes |
| `updateProductList` | A list is filtered, sorted or paged |
| `updatedProduct` | Another variant is chosen |
| `clickQuickView` | Quick view is opened. Hummingbird spells it `clickQuickview`,[^18] so listen for both. |
| `changedCheckoutStep` | The customer moves between checkout steps |

`prestashop.on()` does not exist until the theme's script has run, and calling it earlier throws an error.[^10] Wait for the page:

```js
document.addEventListener('DOMContentLoaded', function () {
  prestashop.on('updateCart', function (event) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'cart_updated',
      cart_reason: event.reason && event.reason.linkAction
    });
  });
});
```

Test it in your own theme and check what `event.reason` holds there. This sample was not run on a live shop.

## Purchases are missing

`displayOrderConfirmation` runs only when the customer's browser opens the order confirmation page.[^11] Someone who pays at an external provider and closes the tab has a real order and no purchase event. Compare the missing orders by payment method. If they share one, check that provider's return address.

When you test, note that a guest is logged out as soon as the page has been shown,[^11] so reloading it is not a fair test. Place a new order each time.

To count every order, send the purchase from the server with a module on the `actionValidateOrder` hook, which runs for each new order,[^16] and [remove duplicates](doc:concepts/tracking/duplicate-events) by order ID.

**One-page checkout** came with PrestaShop 9.2, and you can switch to it in the back office.[^15] Its own README says that it is not ready for live shops.[^14] Tracking that depends on checkout steps needs a new test after the switch.

## An old script keeps running

With **Smart cache for JavaScript** on, PrestaShop joins local scripts that have no `async` or `defer` into one file. The name of that file depends on the list of files, not on what is in them, and an existing file is not rebuilt.[^13] After you edit a script, clear the cache under **Advanced Parameters > Performance**. Remote scripts and inline code are not affected.

## The shop is in maintenance mode

Visitors then get a separate page with status 503 and only the `displayMaintenance` hook.[^12] Tags on other hooks do not load. You may still see the normal shop, because logged-in employees can be let through,[^17] so test from a private window.
