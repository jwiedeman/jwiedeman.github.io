---
title: Add scripts and tags
summary: Paste code into Header or Footer custom HTML under General settings, or use a widget plugin when it needs store data.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.60.0/src/Presentation/Nop.Web/Views/Shared/_Root.Head.cshtml
    quotes:
      - '@Html.Raw(commonSettings.HeaderCustomHtml)'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/custom-html.md
    quotes:
      - 'go to **Configuration → Settings → General settings**'
      - 'choose its name from the multi-store configuration dropdown list and select all the checkboxes needed on the left to set custom values for them.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/App_Data/Localization/defaultResources.nopres.xml
    quotes:
      - 'If you cannot find a required setting on a page, switch to the Advanced mode to see all the available settings.'
      - 'Enter a custom <head> tag(s) here. For example, some custom <meta> tag.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/_Root.Head.cshtml
    quotes:
      - '@Html.Raw(commonSettings.HeaderCustomHtml) </head>'
      - '@Html.Raw(commonSettings.FooterCustomHtml) </body>'
      - 'NopHtml.AppendHeadCustomParts(seoSettings.CustomHeadTags);'
      - '@NopHtml.GenerateHeadCustom()'
      - 'widgetZone = PublicWidgetZones.HeadHtmlTag'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Cms/IWidgetPlugin.cs
    quotes:
      - 'Task<IList<string>> GetWidgetZonesAsync();'
      - 'Type GetWidgetViewComponent(string widgetZone);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Infrastructure/PublicWidgetZones.cs
    quotes:
      - 'HeadHtmlTag => "head_html_tag"'
      - 'BodyStartHtmlTagAfter => "body_start_html_tag_after"'
      - 'BodyEndHtmlTagBefore => "body_end_html_tag_before"'
      - 'ProductDetailsTop => "productdetails_top"'
      - 'CheckoutCompletedTop => "checkout_completed_top"'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/wwwroot/js/public.ajaxcart.js
    quotes:
      - 'nopCommerce ajax cart implementation'
      - '//add a product to the cart/wishlist from the catalog pages'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/web.config
    quotes:
      - 'script-src * ''unsafe-inline'' ''unsafe-eval'''
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/csp-headers.md
    quotes:
      - 'To add this custom meta tag, you can go to `www.yourStore.com/Admin/Setting/GeneralCommon` and find **`Custom <head> tag`**'
order: 1
---

From version 4.60, no file editing is needed.[^1]

1. In the admin area, go to [[fact:nopcommerce#custom_html_path]].[^2] If the panel is hidden, switch the page to **Advanced** mode.[^3]
2. Paste the code in **Header custom HTML** (printed last in `<head>`) or **Footer custom HTML** (printed last in `<body>`):[^4]

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Save. The default layout prints it on every public page, checkout included.

In a multi-store installation, choose the store first, then tick the override box beside the field.[^2] Otherwise the code goes to all stores.

## Code that must run first

The SEO panel on the same settings page has a similar field, **Custom `<head>` tag**. It is meant for `<meta>` elements such as verification tags.[^3] It is also printed before the stylesheets and before anything a widget plugin adds to `<head>`, while Header custom HTML comes after both.[^4]

That order matters for [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2). If you use the bundled Google Analytics plugin, a consent default in Header custom HTML arrives too late. Put it in **Custom `<head>` tag**.

## When the code needs page or order data

Those fields are plain HTML; they cannot read the product or order. Write a plugin that implements `IWidgetPlugin`[^5] and renders into a widget zone:[^6]

| Zone | Where it is |
|---|---|
| `head_html_tag` | in `<head>`, before the header custom HTML |
| `body_start_html_tag_after` | start of `<body>` |
| `body_end_html_tag_before` | end of the page content, before the footer scripts |
| `productdetails_top` | product page |
| `checkout_completed_top` | order confirmation page |

A plugin is kept apart from the core files. Editing `Views/Shared/_Root.Head.cshtml` also works, but you must merge the change by hand each time you upgrade.

A custom theme can replace `_Root.Head.cshtml`. If the header field seems to do nothing, check that the theme's copy still prints `commonSettings.HeaderCustomHtml`; themes written for older versions may not.

## Navigation and policy

Pages are full document loads. Adding to the cart usually is not: the standard theme does it in the background,[^7] so a tag that waits for a new page misses it.

On IIS, the `web.config` that ships with nopCommerce sends a Content-Security-Policy that allows scripts from any host.[^8] A stricter one may have been set there, on another web server, or as a meta tag in **Custom `<head>` tag**, as nopCommerce's documentation shows.[^9] In that case, add your script's host to `script-src`.

## Check that it works

Open the public store in a private window and look for `tag.js` in the Network panel on the home page, a product page and checkout.
