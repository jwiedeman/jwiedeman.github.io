---
title: Events not firing
summary: Cached pages, failed cart adds, consent settings and hybrid storefronts are what breaks tracking on Commerce Cloud.
status: proven
checked: 2026-12-22
sources:
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/client/product_base.js.html
    quotes:
      - '$(this).trigger(''updateAddToCartFormData'', form);'
      - '$(''body'').trigger(''product:afterAddToCart'', data);'
      - 'var messageType = response.error ? ''alert-danger'' : ''alert-success'';'
      - 'quantity: getQuantitySelected($(this))'
      - 'pidsObj = JSON.stringify(setPids);'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/client/cart_cart.js.html
    quotes:
      - '$(''body'').trigger(''cart:update'');'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-iscache.html
    quotes:
      - 'After a page is cached, the system bypasses the controller that renders the page.'
      - 'If session information gets cached and is mistakenly displayed to other shoppers, unexpected results can occur.'
      - 'display session information only in a remotely included, non-cached request'
      - 'attribute setting, which explicitly disables page caching, is deprecated.'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_scripts_middleware_cache.js.html
    quotes:
      - 'function applyPromotionSensitiveCache(req, res, next) {'
      - 'res.cachePeriod = 24;'
      - 'res.personalized = true;'
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-sfra-consent-tracking.html
    quotes:
      - 'When set to Opt-in, personal information is not tracked by default for all shoppers visiting the site'
      - 'To set this preference, select Merchant Tools > site > Site Preferences > Privacy.'
      - 'If the shopper allows tracking, it is enabled during the shopper''s session.'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/tracking-consent.html
    quotes:
      - 'The cookie value is 0 if tracking is consented to and 1 if it isn''t.'
      - 'PWA Kit overrides any default tracking configuration that you set under privacy preferences in Business Manager.'
      - 'If a shopper closes the banner or doesn''t make a selection in the banner, the default DNT state is set to false (track activity).'
      - 'Use effectiveDnt to trigger or prevent actions such as API calls.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-analytics.html
    quotes:
      - 'No analytics events are sent until a shopper grants consent'
      - 'so adapters that require a category never fire'
      - 'these requests don''t appear under the Fetch/XHR filter in your browser''s Network tab'
      - 'Engagement adapter configuration is protected. To change adapter settings, update config.server.ts, rebuild, and redeploy.'
      - 'Use eventToggles to determine which events the adapter processes.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/hybrid-auth-shared-setup.html
    quotes:
      - 'When a shopper moves from a PWA Kit page to an SFRA page, the DNT cookie''s expiration changes from the refresh token''s expiry to a session-based expiry.'
      - 'the tracking consent popup/banner is displayed again as expected'
      - 'go to Merchant Tools > Select Site > Site Preferences > Hybrid Auth Settings'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_controllers_Product.js.html
    quotes:
      - 'server.get(''Show'', cache.applyPromotionSensitiveCache, consentTracking.consent, function (req, res, next) {'
  - url: https://developer.salesforce.com/docs/commerce/commerce-solutions/guide/caching-strategies-sk.html
    quotes:
      - 'With personalized caching the cache key is amended by the currently active price books and the applicable promotions.'
order: 2
---

First find out which [storefront type](doc:salesforce-commerce-cloud#storefront-types) the page runs on, because the causes differ. The general method, from click to collection server, is in [events not firing](doc:concepts/tracking/events-not-firing). This page covers what is particular to Commerce Cloud.

## Add to cart on SFRA

SFRA adds products without loading a new page, so a tag that waits for a page view never sees it. Listen for SFRA's own event, `product:afterAddToCart`.

Two details in Salesforce's published source cause wrong data:[^1]

- **The event also fires when the add failed.** If the server answers with an error message, the event still runs. Check `data.error`.
- **The event carries the server's answer, not the product you clicked.** The product ID and quantity are in an earlier event, `updateAddToCartFormData`.

This listener uses both. We have not run it on a live store.

```javascript
var lastAdd = null;

$(document).on('updateAddToCartFormData', function (event, form) {
    // Product sets use form.pidsObj. Skip them here.
    lastAdd = form.pidsObj ? null : { item_id: form.pid, quantity: Number(form.quantity) };
});

$('body').on('product:afterAddToCart', function (event, data) {
    if (!lastAdd || !data || data.error) { return; }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: 'add_to_cart',
        ecommerce: { items: [lastAdd] }
    });
});
```

It covers single products. For a product set with one button for everything, the products are in `form.pidsObj` instead.[^1]

Put it in your cartridge's own JavaScript, so that it uses the store's copy of jQuery.

`cart:update` is no substitute. The cart page fires it after a change but passes no data with it,[^2] so it cannot tell you what changed.

## Data belongs to another shopper, or is old

SFRA's standard product page is cached for 24 hours.[^4][^9] While a page is cached, its controller does not run,[^3] so whatever the data layer held at first is served to everyone who follows. SFRA keeps a separate copy only for each combination of price books and promotions.[^4][^10]

- **Safe to print in the page:** product ID, name and category.
- **Never print in a cached page:** customer ID, login status, basket contents or anything else from the session. Salesforce warns that other shoppers can see it.[^3]

Load shopper data from its own uncached route, either as a remote include or with a request from the browser. Do not switch caching off for the whole page with `<iscache status="off"/>`. That setting is deprecated,[^3] and the page gets slower for everyone.

## Consent

| Storefront | Until the shopper answers | Where to look |
|---|---|---|
| SFRA | Not tracked if the **Tracking** preference is **Opt-in**. Tracked if it is not | **Merchant Tools > site > Site Preferences > Privacy**[^5] |
| PWA Kit | Tracked if the shopper closes or ignores the banner, unless a developer changed the default | The project code. It overrides the Business Manager preference[^6] |
| Storefront Next | Nothing is sent | `config.server.ts`[^7] |

These settings control Salesforce's own tracking. Do not assume that they hold back a tag you added. Connect that tag to the choice yourself: in PWA Kit, Salesforce suggests the `effectiveDnt` value for calls to tools such as Google Analytics.[^6] The choice is kept in the `dw_dnt` cookie, where `0` means yes to tracking and `1` means no.[^6]

## Storefront Next sends nothing

- **Accepting the banner changes nothing.** If consent is on but `consentCategories` is missing, there is no category to grant, and adapters that need one never fire.[^7]
- **You are looking in the wrong place.** Events go out as beacons, which the **Fetch/XHR** filter in the Network panel hides. Choose **All** and search for the analytics host.[^7]
- **One event is missing.** Check `eventToggles` for that adapter. A changed setting needs a new build and release.[^7]

## Tracking breaks between old and new pages

On a hybrid site, some pages run on SFRA and others on PWA Kit. Two things go wrong:

- **The tag exists on one side only.** Test a full journey that crosses the border, such as home page to cart.
- **The consent banner comes back.** When a shopper moves from PWA Kit to SFRA, the cookie is shortened to last until the browser closes, so the banner returns on the next visit. Salesforce describes this as expected. The setting that shares the choice between the two is under **Site Preferences > Hybrid Auth Settings**.[^8]

## The script is blocked

PWA Kit and Storefront Next send a security policy that blocks unknown script hosts, and payment pages can have a stricter one. [Add scripts and tags](doc:salesforce-commerce-cloud/setup/add-scripts) shows where to allow a host.
