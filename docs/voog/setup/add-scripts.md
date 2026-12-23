---
title: Add scripts and tags
summary: Paste code under Settings > Site, which prints it only for logged-out visitors, or edit the layouts on plans with developer tools.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/stats-and-maintenance/cookies-notification
    quotes:
      - 'Go to Voog menu Settings > Site and paste the code into the External tracking code field.'
      - 'As anything written in the header and external statistics code blocks are run only in logged out view'
      - "view your website in an incognito window, where you aren't logged in to your Voog account."
  - url: https://www.voog.com/developers/markup/objects/site
    quotes:
      - 'Renders statistics service javascript code configured under site settings screen (external tracking code). It is advised to add this property on all page templates at the end of the HTML document.'
      - 'Renders header code content configured under site settings screen. It is advised to add this property on all page templates at the end of the HTML head tag.'
      - "It's rendered into template only in public mode."
  - url: https://www.voog.com/developers/scripting/ecommerce/tracking-shopping-cart-events
    quotes:
      - 'go to your website and make sure it is in Edit mode. Then, go to Settings > Site and paste the code into the header code area.'
      - "document.addEventListener('voog:shoppingcart:addproduct', function () {"
  - url: https://www.voog.com/integrations
    quotes:
      - 'Analytics Google Analytics Provides a detailed overview'
      - 'Allows you to manage all tracking codes and tags from one place without manually editing the website code.'
      - 'Measures the performance of Facebook and Instagram ads and tracks website conversions.'
  - url: https://www.voog.com/developers/markup/basic-examples/common-page
    quotes:
      - 'there are some necessary Liquid tags at the end of the head and body that should almost always be present in all page layouts: site.stats_header, sitejs_include and site.analytics.'
  - url: https://www.voog.com/pricing
    quotes:
      - 'Contributors Redirect tool API access & developer tools Fully customizable design'
  - url: https://www.voog.com/support/your-websites-design/getting-a-fully-customized-design
    quotes:
      - 'first accessing the Settings > Design menu, choosing Browse themes and then clicking on the Customize its code link on your current theme'
  - url: https://www.voog.com/developers/scripting/ecommerce/shopping-cart
    quotes:
      - 'voog:shoppingcart:addproduct detail: product — the added product object'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/html-head.tpl
    quotes:
      - '{{ site.stats_header }}'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/javascripts.tpl
    quotes:
      - '{% unless editmode %}{{ site.analytics }}{% endunless %}'
order: 1
---

1. Open the site in edit mode and go to **[[fact:voog#code_path]]**.[^3]
2. Paste the code in one of two fields:[^2]

| Field | Where it prints |
|---|---|
| Header code | End of the `<head>` |
| External tracking code | End of the document |

```html
<script async src="https://example.com/tag.js"></script>
```

3. Save.[^1]

Use the header for tags that must load early, and the tracking field for the rest. Google Analytics, Google Tag Manager and Meta Pixel have their own entries in **Integrations**.[^4] Use those instead, and do not add the same tool in both places.

## It does not run while you are logged in

Voog prints both fields only in the logged-out view. Logged in, you will not see the script at all, so test in a private window.[^1] This also keeps your own editing visits out of your data.

## Cookie banners load last

Voog's instructions put a cookie banner in the External tracking code field.[^1] That field prints at the end of the page, after everything in the header code has started.[^2] A banner that must hold back other tags belongs at the top of the Header code field, above them. We found no Voog documentation on whether the Integrations tags load before or after that field. If consent matters, load the tags through the banner or through Tag Manager, and check the order in the page source.

## If nothing appears

Two tags in the page layout print the fields, and a custom design may have dropped them. Voog says nearly every layout needs the three tags below.[^5] Its sample page writes the two `site` tags as `{% %}`. We show the `{{ }}` form, which Voog's object reference[^2] and its boilerplate design[^9] use:

```liquid
<head>
  <!-- other head tags -->
  {{ site.stats_header }}
</head>
<body>
  <!-- page content -->
  {% sitejs_include %}
  {{ site.analytics }}
</body>
```

If the script is missing on some pages only, see [tags missing on one type of page](doc:voog/troubleshoot/common-problems#tags-are-missing-on-one-type-of-page).

## One page type

Put the script in that page's layout instead of the settings fields. Editing layouts needs a plan with developer tools: [[fact:voog#code_plans]].[^6] Open **Settings > Design > Browse themes** and click **Customize its code** on your current theme.[^7]

Voog documents the logged-out rule for the two settings fields, not for scripts in a layout. Wrap yours in `{% unless editmode %}` and `{% endunless %}`, as Voog's boilerplate does with its analytics tag,[^10] or it can run while you edit.

## Online store

Voog announces cart and checkout steps as browser events, and a script in the header field can listen for them.[^3] The added product arrives in `event.detail`:[^8]

```html
<script>
  document.addEventListener('voog:shoppingcart:addproduct', function (event) {
    console.log('Added', event.detail);
  });
</script>
```

## Check that it works

Log out, load a page and look for `tag.js` in the browser's Network panel.
