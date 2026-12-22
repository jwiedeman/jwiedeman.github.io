---
title: Add scripts and tags
summary: Create a JavaScript Resource, assign it to the head_tag or footer_js group, and choose whether it runs on all pages or named ones.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/css-js-resources/
    quotes:
      - 'JavaScript Resources displays the batch list of all JavaScript records for the branch.'
      - 'References a path to a JavaScript file hosted externally, typically from a CDN.'
      - 'Outputs an inline Script tag (no need to include the <script> tag in the template)'
      - 'If the script is not global, you can select which pages you want it to appear on.'
      - 'A script must be active to be output to the page.'
      - 'Either global, or assigned to a page that you expect to be output'
      - 'That resource group must be output in a template that gets rendered on the page.'
      - '<mvt:item name="head" param="{{RESOURCE_GROUP_CODE}}" />'
      - 'If deleted it will be deleted across all branches on the store.'
      - 'custom tag attributes that you have added'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/mmt/resourcegroups/head_tag.json
    quotes:
      - '"GTM-dataLayer", "GTM-head-tag"'
  - url: https://docs.miva.com/developer/developer-resources/miva-feature-documentation/integrating-page-builder/
    quotes:
      - 'Never delete default Resource Groups'
      - 'editing a hardcoded CSS or JS file in a branch immediately affects the live site'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=default-http-https-pages
    quotes:
      - 'Checkout: Customer Information'
      - 'Checkout: Shipping/Payment Selection'
      - 'Checkout: Payment Information'
  - url: https://docs.miva.com/developer/miva-master-class/optimized-miva-code/
    quotes:
      - 'Static or semi-static pages (like category, product, or content pages) can be cached fully in Redis'
      - 'Invalidate or bypass cache for personalized content'
  - url: https://docs.miva.com/developer/developer-training/template-language/core-syntax-fundamentals/entities_encoding/
    quotes:
      - 'preventing syntax errors in the JavaScript object'
      - 'Depending on the items assigned to a page, different entities become accessible'
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/branch-management/
    quotes:
      - 'JavaScript Resource changes'
      - 'The resources assigned to a group are tracked per branch.'
      - 'Always use the preview URL to verify changes before merging into the primary branch'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/mmt/resourcegroups/footer_js.json
    quotes:
      - '"code": "footer_js"'
order: 1
---

Miva manages scripts as Resources, so you rarely need to edit a template.

## Add a script

1. Go to **[[fact:miva#js_resources_path]]** and add a resource. Miva's documentation calls this area CSS/JS Resources.
2. Enter a **Code**, such as `example_tag`.
3. Set **Type** to **External File** and enter `https://example.com/tag.js`. For inline code choose **Inline Script** and enter the JavaScript without `<script>` tags.
4. In the tag attributes, add `async` or `defer`.
5. Turn **Global** on for every page. Leave it off to pick pages, such as `INVC` for the order confirmation.
6. Turn **Active** on and save.
7. Assign the resource to a group.[^1]

Shadows, Miva's own theme, has two general groups for scripts: `head_tag`, which holds the tag manager,[^2] and `footer_js`.[^8] Use the first for code that must load early and the second for the rest. Another theme may name its groups differently or have none, so look at the list in your store.

The page source should then contain something like this:

```html
<script src="https://example.com/tag.js" async></script>
```

## If it does not appear

The resource has to be active, and all three of these must be true:[^1]

- it is Global or assigned to that page
- it belongs to a group
- the page's template prints that group

To print a custom group, add `<mvt:item name="head" param="your_group" />` to the template.[^1]

Then check the branch. Script changes and group assignments are recorded per branch, so a resource made in a development branch is not live until you merge it.[^7]

**Groups are shared between branches.** Deleting one in a development branch deletes it on the live store, along with its assignments. Never delete the default groups.[^3] The same trap applies to a script file that a template links directly: branches share the file, so an edit is live at once.[^3]

## Checkout

Checkout pages are store pages with their own codes: `OCST` for customer details, `OSEL` for shipping and payment selection, `OPAY` for payment and `INVC` for the invoice, which is the order confirmation.[^4] A Global resource is meant for all pages, so expect it on the payment page too. Assign a script to named pages if it has no job there. [PCI DSS](doc:concepts/compliance/pci-dss) explains the rules for scripts on payment pages.

## Print store data in a script

An inline script can use Miva's template variables. Write them with `&mvtj:`, not `&mvt:`, so that a quote mark in a product name does not break the script. Which variables exist depends on the items assigned to the page.[^6]

```js
var productName = "&mvtj:product:name;";
```

Do not print a customer's name, email or basket into a page that Miva caches. Category, product and content pages can be stored as finished HTML, and personal content has to bypass that cache.[^5]

## Check it is live

Open the store in a private window and search the page source for the script's address. Check a product page, the basket and a test order confirmation, since each uses its own template.
