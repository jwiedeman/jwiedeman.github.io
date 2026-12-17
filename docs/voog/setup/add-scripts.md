---
title: Add scripts and tags
summary: Paste code under Settings > Site, which prints it only for logged-out visitors, or edit the layouts on plans with developer tools.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.voog.com/developers/markup/objects/site
  - https://www.voog.com/developers/markup/basic-examples/common-page
  - https://www.voog.com/support/stats-and-maintenance/cookies-notification
  - https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
  - https://www.voog.com/pricing
order: 1
---

1. Open the site in edit mode and go to **[[fact:voog#code_path]]**.
2. Paste the code in one of two fields:

| Field | Where it prints |
|---|---|
| Header code | End of the `<head>` |
| External tracking code | End of the `<body>` |

```html
<script async src="https://example.com/tag.js"></script>
```

3. Save.

Use the header for tags that must load early, and the tracking field for the rest. For Google Analytics, Google Tag Manager and Meta Pixel, use **Integrations** in the bottom toolbar instead. Do not add the same tool in both places.

## It does not run while you are logged in

Voog prints both fields only on the public view. Logged in, you will not see the script at all. Test in a private window. This also keeps your own editing visits out of your data.

## If nothing appears

The fields are printed by two tags in the page layout. A custom design may have dropped them. Every layout needs both:

```liquid
<head>
  <!-- other head tags -->
  {% site.stats_header %}
</head>
<body>
  <!-- page content -->
  {% sitejs_include %}
  {% site.analytics %}
</body>
```

Error pages, blog articles and product pages can each have their own layout, so check those as well as the main one.

## One page type

Put the script in that layout instead of the settings fields. Code placed directly in a layout runs in edit mode too. Editing layouts needs a plan with developer tools, which Voog's pricing page lists on the higher plans only.

## Online store

Voog announces cart and checkout steps as browser events, such as `voog:shoppingcart:addproduct` and `voog:checkout:show`. A script in the header field can listen for them:

```html
<script>
  document.addEventListener('voog:shoppingcart:addproduct', function (event) {
    console.log('Added', event.detail);
  });
</script>
```

## Check that it works

Log out, load a page and look for `tag.js` in the Network panel.
