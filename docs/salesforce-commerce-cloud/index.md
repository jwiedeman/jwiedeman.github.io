---
title: Salesforce Commerce Cloud
summary: Salesforce's hosted ecommerce platform for large retailers, formerly Demandware and now officially B2C Commerce.
status: imported
---

Salesforce bought Demandware in 2016 and renamed it. Its documentation now calls the product **B2C Commerce**. Salesforce runs the servers; you build and deploy the storefront. It suits large retailers with several sites, countries or brands, and needs a development team. Smaller stores pay for scale they do not use.

## Storefront types

| Storefront | Built with | Page changes |
|---|---|---|
| SiteGenesis | The oldest template set | Full page load |
| SFRA | ISML templates and JavaScript controllers on Salesforce's servers | Full page load |
| Composable Storefront | PWA Kit, a React framework, on Managed Runtime | In the browser |
| Storefront Next | React, generally available since 2026 | In the browser |

A retailer can run two at once while moving from one to another. Tracking then has to work in both, and sessions must survive the jump between them.

## How SFRA works

- **Cartridges** are code packages. The cartridge path lists them in order, and the first match wins. Your own cartridges go to the left of `app_storefront_base`.
- **ISML templates** print the HTML. **Controllers** collect the data and pass it to the template as `pdict`.
- **Business Manager** is the admin. Account IDs are usually kept there as custom site preferences, under **Merchant Tools > Site Preferences > Custom Preferences**.
- **Page caching** stores rendered pages, including any script values in them. Load shopper data from a controller that is not cached.

Salesforce adds its own data collection to each page for its reports and for sorting rules, called Active Data. It is separate from any analytics tool you install.

## Product data on SFRA

Extend the product controller in your own cartridge:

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
    }

    res.setViewData(viewData);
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

Products sold as sets or with a price range have no single `sales` price, so expect empty values there.

Order totals in the standard order model are formatted text, such as `$1,250.00`, and the format changes with the locale. Stripping symbols in the browser breaks on amounts such as `1.250,00`. Add the raw numbers in the controller instead.

For add to cart, the standard SFRA script triggers `product:afterAddToCart` on the page body, with the server's response attached.

## Common faults

| Symptom | Likely cause |
|---|---|
| Template change has no effect | The cartridge is missing from the path, sits to the right of the base cartridge, or the page is still cached |
| Script breaks on some products | A quote mark in the name. Print values as JSON, as above |
| Purchase counted again on refresh | The confirmation page was reloaded. Use the order number as the transaction ID |
| Test orders in live reports | The sandbox uses the production account ID. Set the site preference separately for each instance |
