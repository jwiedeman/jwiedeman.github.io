---
title: Add scripts and tags
summary: Paste small scripts under Content > Design > Configuration, or ship them in a module; checkout blocks anything not allowed by its security policy.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.adobe.com/commerce/php/development/security/content-security-policies
  - https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-25030
  - https://experienceleague.adobe.com/en/docs/commerce-admin/content-design/design/page-setup
  - https://github.com/magento/magento2/tree/2.4-develop/app/code/Magento/Theme
  - https://github.com/magento/magento2/blob/2.4-develop/app/code/Magento/Checkout/etc/config.xml
order: 1
---

There are two routes. The Admin field is quick. A module is better for anything that must run in checkout, because the tag and its security allowance ship together.

## From the Admin

1. Open **[[fact:magento#design_config_path]]** and click **Edit** on the store view.
2. Expand **HTML Head** and paste the code in **Scripts and Style Sheets**:

```html
<script async src="https://example.com/tag.js"></script>
```

3. For code at the end of the page, use **Footer > Miscellaneous HTML**.
4. Save, then flush the cache under **System > Cache Management**.

The setting belongs to a store view, so check each one on a multi-store site.

## From a module

Create a module and add `view/frontend/layout/default.xml`, which applies to every storefront page:

```xml
<?xml version="1.0"?>
<page xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:noNamespaceSchemaLocation="urn:magento:framework:View/Layout/etc/page_configuration.xsd">
    <head>
        <script src="https://example.com/tag.js" src_type="url" async="true"/>
    </head>
</page>
```

To limit the tag to one page type, name the file after the layout handle instead: `catalog_product_view.xml` for product pages, `checkout_index_index.xml` for checkout, `checkout_onepage_success.xml` for the order confirmation.

For inline code, put a `.phtml` block in the `head.additional` block and print the script through `$secureRenderer`, so Magento adds it to the security policy:

```php
<?= $secureRenderer->renderTag('script', [], "window.exampleTag = { ready: true };", false) ?>
```

## Content Security Policy

From 2.4.7, checkout enforces its policy and refuses unlisted inline scripts. Other pages only report violations to the browser console. A tag can therefore work everywhere except checkout.

Allow an external host in the module's `etc/csp_whitelist.xml`:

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

`script-src` lets the file load. `connect-src` lets it send data. Missing the second gives a tag that loads and reports nothing.

Magento cannot allow inline code from the two Admin fields by itself, because they accept any HTML. Add its SHA-256 hash to `csp_whitelist.xml`, or move the code into a module. A hash stops matching as soon as one character changes.

## Caching and checkout

- Full page cache serves the same HTML to everyone. Never print customer or cart data into a script. Read it in the browser from `Magento_Customer/js/customer-data`.
- The standard checkout moves between shipping and payment without a page load. Only the part of the address after `#` changes.
- Themes that replace Luma, such as Hyvä, drop RequireJS and Knockout. Code that depends on either does not run there.

## Check that it works

Open a storefront page signed out, find `tag.js` in the Network panel, then repeat in checkout with the Console open. "Refused to execute" or "Refused to load" means the security policy blocked it.
