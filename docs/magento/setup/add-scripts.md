---
title: Add scripts and tags
summary: "Paste small scripts under Content > Design > Configuration, or ship them in a module; checkout blocks anything not allowed by its security policy."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/content-design/design/page-setup
    quotes:
      - 'On the Admin sidebar, go to Content > Design > Configuration.'
      - 'Find the store view that you want to configure and click Edit in the Action column.'
      - 'Contains scripts that must be included in the HTML before the closing <head> tag.'
      - 'An input box where you can upload miscellaneous scripts to the server that must be placed just before the closing <body> tag.'
      - 'can be configured for each store view.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/configuration-guide/cli/manage-cache
    quotes:
      - 'Go to System > Tools > Cache Management.'
  - url: https://developer.adobe.com/commerce/frontend-core/guide/layouts/xml-manage
    quotes:
      - 'When adding external resources, specifying the src_type="url" argument value is a must.'
  - url: https://github.com/magento/magento2/blob/2.4.9/lib/internal/Magento/Framework/View/Result/Page.php
    quotes:
      - 'Set up default handles for current page'
      - "$this->addHandle('default');"
  - url: https://developer.adobe.com/commerce/php/module-reference/module-checkout
    quotes:
      - 'checkout_index_index'
      - 'checkout_onepage_success'
  - url: https://developer.adobe.com/commerce/frontend-core/guide/layouts/product-layouts
    quotes:
      - 'Common layout. Affects all product types'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Catalog/view/frontend/layout/default.xml
    quotes:
      - 'name="head.additional" as="head.additional" template="Magento_Theme::html/container.phtml"'
  - url: https://developer.adobe.com/commerce/php/development/security/content-security-policies
    quotes:
      - 'In Adobe Commerce and Magento Open Source version 2.4.7 and later, CSP is configured in restrict-mode by default for payment pages in the storefront and admin areas, and in report-only mode for all other pages.'
      - 'only whitelisted inline scripts are allowed'
      - 'By default, CSP violations are written to the browser console'
      - "adding a csp_whitelist.xml to your custom module's etc folder."
      - 'Defines the sources for JavaScript <script> elements.'
      - 'Defines the sources that can be loaded using script interfaces.'
      - 'You must use Magento\Framework\View\Helper\SecureHtmlRenderer, which is available as a $secureRenderer variable in the .phtml templates'
      - 'You must whitelist the content of the script and style tags that you add in the Admin.'
      - 'Refused to execute inline script because it violates the following Content Security Policy directive'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/etc/config.xml
    quotes:
      - '<storefront_checkout_index_index>'
      - '<report_only>0</report_only>'
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-25030
    quotes:
      - 'it is impossible to hash and whitelist the content of those fields automatically'
      - 'If the hash does not match the script exactly, execution is denied.'
  - url: https://developer.adobe.com/commerce/php/development/cache/page/private-content
    quotes:
      - 'Use our customer-data JS library to store private data in local storage'
  - url: https://developer.adobe.com/commerce/php/development/cache/page/public-content
    quotes:
      - 'By default, all pages in Adobe Commerce and Magento Open Source are cacheable'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Checkout/view/frontend/web/js/model/step-navigator.js
    quotes:
      - 'window.location.hash = hash;'
  - url: https://docs.hyva.io/welcome/technical-vision.html
    quotes:
      - 'got rid of the parts we would gladly live without (Knockout, RequireJS, and jQuery)'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Multishipping/etc/config.xml
    quotes:
      - '<storefront_multishipping_checkout_billing>'
      - '<report_only>0</report_only>'
order: 1
---

There are two routes. The Admin field is quick. A module is better for anything that must run in checkout, because the tag and its security allowance ship together.

## From the Admin

The setting belongs to a store view, so repeat these steps for each one on a multi-store site.[^1]

1. Open **[[fact:magento#design_config_path]]** and click **Edit** on the store view.
2. Expand **HTML Head** and paste the code in **Scripts and Style Sheets**:

```html
<script async src="https://example.com/tag.js"></script>
```

3. For code at the end of the page, use **Footer > Miscellaneous HTML**.
4. Save, then flush the cache under **System > Tools > Cache Management**.[^2]

## From a module

Create a module and add `view/frontend/layout/default.xml`. Magento adds the `default` layout handle to the pages it renders, so the tag loads on every normal storefront page.[^4] An external file needs `src_type="url"`:[^3]

```xml
<?xml version="1.0"?>
<page xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:noNamespaceSchemaLocation="urn:magento:framework:View/Layout/etc/page_configuration.xsd">
    <head>
        <script src="https://example.com/tag.js" src_type="url" async="true"/>
    </head>
</page>
```

To limit the tag to one page type, name the file after the layout handle instead: `catalog_product_view.xml` for product pages,[^6] `checkout_index_index.xml` for checkout, `checkout_onepage_success.xml` for the order confirmation.[^5]

For inline code, put a `.phtml` block inside the core `head.additional` block[^7] and print the script through `$secureRenderer`, so Magento adds it to the security policy:[^8]

```php
<?= $secureRenderer->renderTag('script', [], "window.exampleTag = { ready: true };", false) ?>
```

These samples show the pattern and were not run against a live store.

## Content Security Policy

From 2.4.7, payment pages enforce their policy and refuse unlisted inline scripts. Other pages only report violations to the browser console.[^8] In the core code of 2.4.9, the enforced storefront pages are `checkout_index_index`, the standard checkout,[^9] and `multishipping_checkout_billing`, the payment step for orders sent to several addresses.[^15] A tag can therefore work everywhere except checkout.

Allow an external host in the module's `etc/csp_whitelist.xml`:[^8]

```xml
<?xml version="1.0"?>
<csp_whitelist xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
               xsi:noNamespaceSchemaLocation="urn:magento:module:Magento_Csp:etc/csp_whitelist.xsd">
    <policies>
        <policy id="script-src">
            <values><value id="example-tag" type="host">https://example.com</value></values>
        </policy>
        <policy id="connect-src">
            <values><value id="example-tag-data" type="host">https://example.com</value></values>
        </policy>
    </policies>
</csp_whitelist>
```

`script-src` lets the file load. `connect-src` covers requests made by scripts.[^8] Missing the second can give a tag that loads and reports nothing.

Magento cannot allow inline code from the two Admin fields by itself. Add its SHA-256 hash to `csp_whitelist.xml`, or move the code into a module. The hash must match the script exactly, so any edit breaks it.[^10]

## Caching and checkout

- Pages are cacheable by default,[^12] so the same HTML can reach many visitors. Never print customer or cart data into a script. Read it in the browser from `Magento_Customer/js/customer-data`.[^11]
- The standard checkout moves between shipping and payment without a page load. Only the part of the address after `#` changes.[^13]
- The Hyvä theme drops RequireJS, Knockout and jQuery.[^14] Code that depends on any of them does not run there.

## Check that it works

Open a storefront page signed out, find `tag.js` in the Network panel, then repeat in checkout with the Console open. An error that names the Content Security Policy, such as "Refused to execute inline script", means the browser blocked the tag.[^8]
