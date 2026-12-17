---
title: Add scripts and tags
summary: Paste code into Header or Footer custom HTML under General settings, or use a widget plugin when it needs store data.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/Views/Shared/_Root.Head.cshtml
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Core/Domain/Common/CommonSettings.cs
  - https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Infrastructure/PublicWidgetZones.cs
  - https://docs.nopcommerce.com/en/developer/tutorials/csp-headers.html
order: 1
---

From version 4.60, no file editing is needed.

1. In the admin area, go to [[fact:nopcommerce#custom_html_path]]. Switch the page to its advanced view if the panel is hidden.
2. Paste the code in **Header custom HTML** (printed last in `<head>`) or **Footer custom HTML** (printed last in `<body>`):

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Save. The default layout prints it on every public page, checkout included.

In a multi-store installation, choose the store first, then tick the override box beside the field. Otherwise the code goes to all stores.

The SEO panel has a similar field, **Custom `<head>` tag**. It is printed earlier, before the stylesheets, and is meant for verification tags and other `<meta>` elements.

## When the code needs page or order data

Those fields are plain HTML; they cannot read the product or order. Write a plugin that implements `IWidgetPlugin` and renders into a widget zone:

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

Pages are full document loads. Adding to the cart usually is not: the standard theme does it in the background, so a tag that waits for a new page misses it.

nopCommerce's documentation shows adding a Content-Security-Policy as a meta tag through the custom head field. If your store has one there, or a header set by the web server, add your script's host to `script-src`.

## Check that it works

Open the public store in a private window and look for `tag.js` in the Network panel on the home page, a product page and checkout.
