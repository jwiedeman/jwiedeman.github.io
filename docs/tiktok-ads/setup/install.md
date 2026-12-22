---
title: Install the pixel
summary: Create a pixel in Events Manager, put its base code in the head of every page by one route only, then confirm it with Pixel Helper and Test Events.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/get-started-pixel
    quotes:
      - 'Click the app switcher menu in the top-left corner.'
      - 'Click Connect data source.'
      - 'If you select Partner Setup, you will be directed to a page where you can select different supported TikTok partners for your integration, like Shopify and Google Tag Manager.'
      - 'The maximum character length is 128 characters, including spaces'
      - 'Install the base code onto your website'
      - 'Download TikTok Pixel Helper in the Chrome Store and check for any errors.'
      - 'Use the Diagnostics tab in Events Manager to resolve any issues presented.'
  - url: https://posthog.com/docs/cdp/destinations/tiktok-ads
    quotes:
      - 'click Connect data source and select Web'
  - url: https://ads.tiktok.com/help/article/partner-integrations-for-web-tracking?lang=en
    quotes:
      - 'Shopify Pixel, Events API'
      - 'WooCommerce Pixel, Events API'
      - 'BigCommerce Pixel'
      - 'Wix Pixel, Events API'
      - 'Wordpress Pixel'
      - 'PrestaShop Pixel, Events API'
      - 'Salesforce Commerce Cloud Events API'
  - url: https://github.com/tiktok/gtm-template-pixel
    quotes:
      - 'You need to first install the TikTok Base Code before using this template.'
      - 'Create a Custom HTML tag in your GTM Web container.'
      - 'The interactive flow guides you in configuring the integration and automatically installs this template and also the Pixel Base Code tag in a few clicks.'
  - url: https://cdn.jsdelivr.net/npm/@c15t/integrations@3.3.0/dist/vendors/ads-and-pixels/tiktok-pixel.js
    quotes:
      - '''https://analytics.tiktok.com/i18n/pixel/events.js'''
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'double check that the 20-character pixel ID has been added to the ttq.load() function'
      - 'title:"Duplicate Pixel ID",desc:"The pixel ID is duplicate. This could impact the pixel data accuracy."'
  - url: https://docs.tealium.com/client-side-tags/tiktok-pixel-tag/
    quotes:
      - 'By default, the TikTok pixel base code tracks a Pageview event on every page.'
      - 'History Observer: Controls whether TikTok automatically reports Pageview events when SPA browser history changes.'
      - 'This prevents TikTok''s library from firing duplicate Pageview events on browser history changes.'
  - url: https://ads.tiktok.com/help/article/about-tiktok-events-manager
    quotes:
      - 'Test events: Provides instructions on how to test browser-side (TikTok Pixel) and server-side (Events API), and view test event activity.'
  - url: https://ads.tiktok.com/help/article/tiktok-pixel
    quotes:
      - 'Includes descriptive page metadata, structured microdata, page performance data, and button clicks.'
order: 1
---

## 1. Create the pixel

1. In TikTok Ads Manager, open [[fact:tiktok-ads#events_manager_path]].[^1]
2. Click **Connect data source**[^1] and choose **Web**.[^2]
3. Choose **partner** setup (Shopify, Google Tag Manager and others) or **manual** setup.
4. Name the pixel after your website, in up to 128 characters.[^1]

Use one pixel per website, owned by the company's own Business Center, so that it can be [shared](doc:tiktok-ads/admin/account-structure#pixels-belong-to-the-business-center) with every ad account that advertises the site.

## 2. Add the base code

Use exactly one of these routes. If the same pixel loads twice, TikTok's script warns that the duplicate can make the data inaccurate.[^6]

### A. Your platform has a TikTok integration

Connect it and paste nothing. Check what the integration covers, because many send browser events only. TikTok's partner list has pixel and Events API for Shopify, WooCommerce, Wix and PrestaShop, pixel only for BigCommerce and WordPress, and Events API only for Salesforce Commerce Cloud.[^3]

### B. Google Tag Manager

The easy way is to pick Google Tag Manager as the partner in Events Manager. The guided flow adds both the base code and TikTok's template to your container.[^4]

By hand, it takes two tags. TikTok's **TikTok Pixel** template from the gallery sends events, but it does not load the pixel. First create a **Custom HTML** tag with the base code, fired on **All Pages**. The template needs it to be there already.[^4]

### C. Code on the page

Copy the base code from Events Manager and paste it in the `<head>` of every page. Use TikTok's copy rather than one from a blog, because it carries your pixel ID.

The code sets up a `ttq` queue, loads `https://analytics.tiktok.com/i18n/pixel/events.js`,[^5] and ends with two calls. The ID in the first is 20 characters long:[^6]

```js
ttq.load('CXXXXXXXXXXXXXXXXXXX'); // your pixel ID
ttq.page();                        // sends a page view
```

[Events](doc:tiktok-ads/setup/track-events) and [customer details](doc:tiktok-ads/setup/advanced-matching) go after this.

## Single-page apps

The pixel can send a page view by itself when the browser history changes. If your router also calls `ttq.page()`, views are counted twice. Tealium's guide describes the setting behind this, `historyObserver`, and turns it off for sites that send their own.[^7] Pick one of the two.

## 3. Check it

1. Install TikTok's **Pixel Helper** extension for Chrome and open your site.[^1]
2. In Events Manager, open **Test events** to watch browser or server events arrive.[^8]
3. Come back a day later and open the **Diagnostics** tab,[^1] for problems that only show with real traffic.

If nothing arrives, see [common problems](doc:tiktok-ads/troubleshoot/common-problems). The only event the base code sends is a page view,[^7] although TikTok says the pixel also collects page metadata and button clicks.[^9] The next step is [conversion events](doc:tiktok-ads/setup/track-events).
