---
title: Install the pixel
summary: Copy the Outbrain pixel from Amplify's Conversions tab and paste it into the head of every page, or let Amplify publish it to your Google Tag Manager container; it loads obtp.js and sends PAGE_VIEW.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/install-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
  - https://www.outbrain.com/help/advertisers/outbrain-pixel-gtm/
  - https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
  - https://www.outbrain.com/help/advertisers/how-to-implement-outbrain-pixel-and-track-conversions-in-shopify/
  - https://www.outbrain.com/help/advertisers/how-does-outbrains-pixel-track-conversions/
order: 1
---

If you target the EU or UK, set up [consent](doc:outbrain/setup/consent) first. Without it the pixel records nothing there.

## Choose a method

| Your site | Method |
|---|---|
| Shopify | Outbrain's Shopify app, now labeled "Teads Conversion Pixel" |
| WordPress, WooCommerce, Wix, HubSpot, Drupal, Elementor | Outbrain has a guide for each in the help centre |
| Google Tag Manager | Let Amplify publish the tag, or add it yourself |
| Anything else | Paste the code into the head of every page |

Use one. Outbrain's Pixel Tracker reports **Multiple Pixels Found** when the same pixel is on a page twice, and tracking can break.

## Paste it by hand

1. In Amplify, open **Conversions** in the left rail and click **Outbrain Pixel** at the top right.
2. Copy the code.
3. Paste it inside `<head>` on every page, so that URL-based conversions work anywhere on the site.

The code looks like this, with your marketer ID in place of the placeholder:

```html
<script data-obct type="text/javascript">
  /** DO NOT MODIFY THIS CODE**/
  !function(_window, _document) {
    var OB_ADV_ID = ['00XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'];
    if (_window.obApi) {var toArray = function(object) {return Object.prototype.toString.call(object) === '[object Array]' ? object : [object];};_window.obApi.marketerId = toArray(_window.obApi.marketerId).concat(toArray(OB_ADV_ID));return;}
    var api = _window.obApi = function() {api.dispatch ? api.dispatch.apply(api, arguments) : api.queue.push(arguments);};api.version = '1.1';api.loaded = true;api.marketerId = OB_ADV_ID;api.queue = [];var tag = _document.createElement('script');tag.async = true;tag.src = '//amplify.outbrain.com/cp/obtp.js';tag.type = 'text/javascript';var script = _document.getElementsByTagName('script')[0];script.parentNode.insertBefore(tag, script);
  }(window, document);
  obApi('track', 'PAGE_VIEW');
</script>
```

Reconstructed from Outbrain's published example; we have not run it. Copy yours from Amplify rather than this page.

## Several advertisers on one site

If your account holds several advertisers (marketers) that share a site, list all their IDs in the `OB_ADV_ID` array instead of adding several pixels. Each advertiser still needs its own conversion rules, with identical event names. Outbrain suggests a one-day conversion window in that case, so that one sale is not credited to two advertisers.

## Google Tag Manager

**Automatic:** in Amplify, **Conversions → Create Conversion → Outbrain Pixel → Install via Google Tag Manager → Connect your account**, accept the terms, choose the container, then **Publish**. This lets Outbrain publish your container, including any other unpublished changes in that workspace, so review the workspace first. It sets up URL-based conversions only; event conversions still need their own tags and triggers.

**Manual:** add Outbrain's tag in GTM with your marketer ID, firing on all pages, and a separate tag per event conversion.

## Check it

- Amplify's Conversions tab shows the pixel as **Active**, **No Recent Activity** (nothing for 72 hours) or **Not Active**.
- The **Outbrain Pixel Tracker** browser extension lists errors on the page.
- In the network panel, search for `tr.outbrain`. A 200 or 304 response means the pixel fired.
