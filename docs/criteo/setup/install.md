---
title: Install the OneTag
summary: Add Criteo's dynamic loader and a visit tag to the head of every page, through an e-commerce plugin, Google Tag Manager or code, then check the Events Tracking dashboard.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/introduction-to-the-criteo-onetag-8fjCDwCENw.md
  - https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
  - https://help.criteo.com/kb/guide/en/switching-to-the-dynamic-loader-for-criteo-onetag-2khAnEokH0.md
  - https://help.criteo.com/kb/guide/en/google-tag-manager-implementation-Jllb9QtgOk.md
  - https://help.criteo.com/kb/guide/en/criteo-onetag-technical-notes-QZ3zlb5L6E.md
  - https://github.com/criteo/gtm-criteo-loader
  - https://github.com/criteo/gtm-criteo-onetag
order: 1
---

The OneTag has two parts: a **loader** that fetches Criteo's script, and **events** pushed into a queue, `window.criteo_q`, that say what the visitor is doing. Both go on every page. Your **partner ID** identifies the site; it is the `partnerId` number in the address bar when you are signed in to Commerce Growth.

Start in Commerce Growth at **[[fact:criteo#events_path]]**, which offers three routes.

## A. E-commerce platform plugin

For Shopify, WooCommerce, PrestaShop, Magento and around thirty other platforms, choose **E-commerce platform** and follow the plugin steps. No code is needed. The plugin does not collect cookie consent; you must still handle that, as described in [consent](doc:criteo/setup/consent).

## B. Google Tag Manager

Commerce Growth offers a ready-made container to import with **Admin → Import Container → Merge**.

- **Follow Criteo standard suggestion** works if your site already pushes GA4 ecommerce events (`view_item`, `add_to_cart`, `purchase` and so on).
- **Adapt Criteo container** is for custom data layers: you attach your own triggers and variables to Criteo's tags.

Criteo also publishes **Criteo Loader** and **Criteo OneTag** tag templates in the GTM Community Template Gallery.

## C. Code on the page

Put the loader in the `<head>` of every page, as early as you can:

```html
<script type="text/javascript" src="//dynamic.criteo.com/js/ld/ld.js?a=YOUR_PARTNER_ID" async="true"></script>
```

On pages that have no other Criteo event, add the visit tag:

```html
<script type="text/javascript">
  window.criteo_q = window.criteo_q || [];
  var deviceType = /iPad/.test(navigator.userAgent) ? "t"
    : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Silk/.test(navigator.userAgent) ? "m" : "d";
  window.criteo_q.push(
    { event: "setAccount", account: YOUR_PARTNER_ID },
    { event: "setSiteType", type: deviceType },
    { event: "viewPage" }
  );
</script>
```

Criteo's published code with placeholders. Not run by us. Other pages use other events; see [track events](doc:criteo/setup/track-events).

If your site still loads `//static.criteo.com/js/ld/ld.js` with no partner ID, that is the old static loader. Replace it with the dynamic one; Commerce Growth shows a warning in Events Tracking when it detects it.

## Check it

1. In Commerce Growth, open **[[fact:criteo#events_path]]**. The event status table covers tags fired in the last 24 hours, marked Working, Optimization or Issue.
2. Install Criteo's **Accurate** Chrome extension to see each tag and its values on your pages.
3. In the browser's Network tab, search for `criteo`.

The loader is asynchronous. After the page has fully loaded, the tag also calls `gum.criteo.com` for identity matching and loads partner pixels in iframes; expect a few extra requests in performance audits, especially for new visitors.
