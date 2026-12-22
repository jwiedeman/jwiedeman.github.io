---
title: Salesforce Commerce Cloud
summary: Salesforce's hosted ecommerce platform for large retailers, formerly Demandware. Four different storefront types share one back end.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.salesforce.com/news/press-releases/2016/07/11/salesforce-completes-acquisition-of-demandware/
    quotes:
      - 'today announced it has completed its acquisition of Demandware'
      - 'what will be the new Salesforce Commerce Cloud'
  - url: https://trailhead.salesforce.com/content/learn/modules/b2c-configure-users-roles-permissions/b2c-learn-about-administrator
    quotes:
      - 'B2C Commerce provides the resources and processing for your ecommerce sites'
      - 'Business Manager is the B2C Commerce online tool for configuring and managing B2C Commerce storefronts'
      - 'The B2C Commerce PIG includes staging, development, and production instances'
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/sfra-faq.html
    quotes:
      - 'SFRA was launched in 2018 as a successor to the SiteGensis framework.'
      - 'In 2021, an alternative to SFRA, PWA Kit and Managed Runtime was launched.'
      - 'SiteGenesis will continue to be supported and receive maintenance for high priority bug fixes and security-related issues'
      - 'merchants completely own their storefront and the underlying code base'
  - url: https://www.salesforce.com/blog/b2c-commerce-june-26-release/
    quotes:
      - 'the General Availability (GA) of Storefront Next'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-pwa-overview.html
    quotes:
      - 'Storefront Next keeps the same B2C Commerce backend model as PWA Kit (SCAPI, SLAS, and Managed Runtime)'
      - 'to a server-first architecture built on React Router 7, Vite, and TypeScript in Storefront Next'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-implementation.html
    quotes:
      - 'A hybrid storefront allows the combination of traditional storefronts built on Salesforce B2C Commerce with decoupled, headless Composable Storefront sites.'
      - 'the longer your site is in hybrid mode, the more time you have to spend on the operating complexity involved'
      - 'Set a due date for transitioning to a 100% Composable site.'
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-customizing-sfra.html
    quotes:
      - 'The system searches the cartridge path for the first template that matches the specified name and location.'
      - 'placing your cartridge to the left of the original cartridge'
      - 'Models in SFRA provide a JSON object layer for the application.'
      - 'Modifies the Show route by appending middleware that adds properties to the viewData object for rendering.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html
    quotes:
      - 'This includes closed source repos like Storefront Reference Architecture.'
      - 'you receive a 404 error from GitHub as if the repository doesn''t exist at all'
      - 'This includes open source repos like Storefront Next, PWA Kit'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_controllers_Product.js.html
    quotes:
      - 'server.get(''Show'', cache.applyPromotionSensitiveCache, consentTracking.consent, function (req, res, next) {'
      - 'res.page(pageLookupResult.page.ID, {}, pageLookupResult.aspectAttributes);'
      - 'product: showProductPageHelperResult.product'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_scripts_helpers_structuredDataHelper.js.html
    quotes:
      - 'name: product.productName'
      - 'name: product.brand'
      - 'if (product.price.type === ''range'') {'
      - 'schema.offers.priceCurrency = product.price.sales.currency;'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_models_totals.js.html
    quotes:
      - 'return !total.available ? ''-'' : formatMoney(total);'
      - 'this.grandTotal = getTotals(lineItemContainer.totalGrossPrice);'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/sfrajsdoc/js/server/app_storefront_base_cartridge_models_price_default.js.html
    quotes:
      - 'var value = price.available ? price.getDecimalValue().get() : null;'
---

Salesforce completed its purchase of Demandware in July 2016 and renamed it Commerce Cloud.[^1] Its documentation calls the product **B2C Commerce**. Salesforce supplies the servers;[^2] you own and maintain the storefront code.[^3]

It suits retailers with several sites, countries or brands and a development team. A store that wants to change its own theme and add a tag without a release should choose something simpler.

## Storefront types

Find out which one a site uses before you plan any work, because code for one does not run on another.

| Storefront | Status | How it is built |
|---|---|---|
| SiteGenesis | Succeeded by SFRA in 2018. Salesforce's FAQ still promises fixes for security and high-priority bugs[^3] | Pages printed on Salesforce's servers |
| SFRA (Storefront Reference Architecture) | Launched in 2018[^3] | Templates and JavaScript controllers on Salesforce's servers |
| Composable Storefront (PWA Kit) | Launched in 2021[^3] | React app on Managed Runtime, Salesforce's hosting for headless stores[^5] |
| Storefront Next | Generally available since the June 2026 release[^4] | React Router 7 on Managed Runtime, with more work done on the server than PWA Kit[^5] |

A site can run old and new pages side by side while it moves.[^6] Salesforce calls this a hybrid storefront. Every tag then has to be built twice, and Salesforce itself advises a fixed end date because the extra work grows with time.[^6]

SFRA's source is closed. GitHub shows a 404 page to anyone whose account is not linked to Commerce Cloud. PWA Kit and Storefront Next are public.[^8]

## How SFRA works

- **Cartridges** are code packages. For each template the system uses the first match on the cartridge path, so your cartridge goes to the left of `app_storefront_base`.[^7]
- **Controllers** collect data and **ISML templates** print it. **Models** turn Salesforce's objects into plain JSON for the templates.[^7]
- **Business Manager** is the admin for the storefronts on one instance. Production, staging and development are separate instances.[^2]
- **The page cache** stores finished pages, with whatever your scripts printed into them. [Events not firing](doc:salesforce-commerce-cloud/troubleshoot/events-not-firing) covers what that does to tracking.

## Product data on SFRA

To print a data layer on product pages, add to the `Product-Show` route from your own cartridge.[^7] We have not run this sample on a live store. The property names come from Salesforce's published SFRA source.[^10][^12]

```javascript
// cartridge/controllers/Product.js
'use strict';

var server = require('server');
server.extend(module.superModule);

server.append('Show', function (req, res, next) {
    var viewData = res.getViewData();
    var product = viewData.product;

    if (product) {
        var sales = product.price && product.price.sales;
        viewData.productAnalytics = JSON.stringify({
            item_id: product.id,
            item_name: product.productName,
            item_brand: product.brand || '',
            price: sales ? sales.value : null,
            currency: sales ? sales.currency : null
        }).replace(/</g, '\\u003c');
        res.setViewData(viewData);
    }

    next();
});

module.exports = server.exports();
```

Print it in a template that your cartridge overrides:

```html
<isif condition="${pdict.productAnalytics}">
  <script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: 'view_item',
      ecommerce: { items: [<isprint value="${pdict.productAnalytics}" encoding="off" />] }
    });
  </script>
</isif>
```

Three cases need extra care:

- **Price ranges.** A product with variants at different prices has a price of type `range`, with a minimum and maximum and no `sales` value.[^10]
- **Page Designer product pages.** If merchandisers built the page in Page Designer, the controller renders that page instead and passes no `product` to it.[^9] The sample then prints nothing.
- **Order totals.** The standard totals are formatted text, and `-` when a total is not available.[^11] Take the number from the order in the controller. Do not strip symbols in the browser, because `1.250,00` and `1,250.00` depend on the locale.
