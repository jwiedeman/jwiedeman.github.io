---
title: Install the pixel
summary: Create a pixel in Events Manager, put its base code as high in the head of every page as you can, then confirm it with Pixel Helper and the Test Events tab.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/get-started-pixel
  - https://ads.tiktok.com/help/article/tiktok-pixel-helper-2.0
  - https://ads.tiktok.com/help/article/test-tiktok-pixel-events-video-walkthrough
  - https://ads.tiktok.com/resources/help/article/how-to-set-up-tiktok-pixel-in-google-tag-manager
  - https://github.com/tiktok/gtm-template-pixel
  - https://ads.tiktok.com/help/article/how-to-use-cookies-with-tiktok-pixel
order: 1
---

## 1. Create the pixel

1. In TikTok Ads Manager, open [[fact:tiktok-ads#events_manager_path]].
2. Click **Connect data source** and choose **Web**.
3. Choose how to connect: a **partner** (Shopify, Google Tag Manager and others) or **manual** setup.
4. Name the pixel (up to 128 characters) and create it.

Create it in the Business Center that owns the website, so that it can be [shared](doc:tiktok-ads/admin/account-structure#pixels-belong-to-the-business-center) with every ad account that advertises the site.

## 2. Add the base code

Use exactly one of these.

### A. Your platform has a TikTok integration

Shopify and other commerce platforms connect through their TikTok app, which installs the pixel and usually the Events API. Do not also paste the code.

### B. Google Tag Manager

TikTok publishes a **TikTok Pixel** template in the GTM community gallery ([source on GitHub](https://github.com/tiktok/gtm-template-pixel)). Add it with your pixel ID and fire it on all pages. Event tags use the same template.

### C. Code on the page

Copy the base code from the setup flow in Events Manager. Use the copy TikTok gives you rather than one from a blog, because it carries your pixel ID and the current list of methods. Paste it as high in the `<head>` of every page as you can. Pixel Helper reports "Pixel code not installed in header" if it sits lower.

The base code defines a `ttq` queue, loads `https://analytics.tiktok.com/i18n/pixel/events.js`, and ends with these two calls:

```js
ttq.load('CXXXXXXXXXXXXXXXXXXX'); // your pixel ID
ttq.page();                        // sends a page view
```

Everything else you add, such as [events](doc:tiktok-ads/setup/track-events) and [identity](doc:tiktok-ads/setup/advanced-matching), calls `ttq` after this.

## 3. Check it

1. Install the **TikTok Pixel Helper** extension for Chrome and open your site. It lists the pixel, each event and parameter errors.
2. In Events Manager, open the pixel and the **Test Events** tab. Enter your URL, open the page (on a phone, scan the QR code) and watch events arrive.
3. Check the **Diagnostics** tab a day later for problems that only show at volume.

If nothing arrives, see [common problems](doc:tiktok-ads/troubleshoot/common-problems).

## Cookies

The pixel uses first-party cookies on your domain and third-party cookies on `tiktok.com`; both are on by default. First-party cookies can be switched off in the pixel's settings in Events Manager, at the cost of matching and attribution. Names and lifetimes are on the [consent page](doc:tiktok-ads/setup/consent#cookies-the-pixel-sets).

## Next

The base code sends page views only. Add [conversion events](doc:tiktok-ads/setup/track-events), then the [Events API](doc:tiktok-ads/setup/server-side).
