---
title: Install the pixel
summary: Copy the Base Pixel from the Pixels & Events tab into the head of every page, or use Google Tag Manager, then check the tab's 15-minute counter.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "To install the pixel, visit the \"Pixel & Events\" tab in your Ads Manager and click \"Setup Pixel.\""
      - "You have the option of installing the pixel directly on your website or through Google Tag Manager"
      - "Standard and Custom conversion events will not be recorded without the Base Pixel"
      - "Changing the codes will prevent conversions from being recorded on your Ads Manager"
      - "If you have a conversion event on a different domain, ensure the Base Pixel is installed across domains"
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "Goes in the <head> of every page"
      - "\"Occurrences in Past 15 Minutes\" column shows how often each pixel fired"
      - "If a pixel reads Inactive, trigger a test conversion, wait about two minutes, and check again"
      - "Without both, conversion tracking, conversion-optimized bidding, multi-event tracking, and audience targeting won't work properly"
  - url: https://github.com/rudderlabs/rudder-sdk-js/blob/develop/packages/analytics-js-integrations/src/integrations/QuoraPixel/nativeSdkLoader.js
    quotes:
      - "'https://a.quora.com/qevents.js'"
      - "window.qp('init', pixelId)"
      - "window.qp('track', 'ViewContent')"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 't("pushState",l),t("replaceState",l),window.addEventListener("popstate",l,!1)'
      - '!0!==window.qp.disablePushState&&e.quoraPixelHelper("track","ViewContent")'
      - '"ViewContent"!=t||e!=this.lastViewContentUrl'
      - 'if(this.uuidToPixel[t]===undefined){var r=new b(t,e);this.uuidToPixel[t]=r}'
      - 'for(var n=0;n<r.length;n++){var i=r[n];this.uuidToPixel[i].track(t,e)}'
      - 'return"https://q.quora.com/_/ad/"'
      - 'var r=new Image;r.src=t'
order: 1
---

The Quora Pixel has two parts. The **Base Pixel** goes on every page. **Event Pixels** fire on conversions; see [track conversions](doc:quora-ads/setup/track-events). Quora says conversion tracking, conversion bidding and audiences do not work properly unless you install both.[^2]

## Manual install

1. Open the [[fact:quora-ads#pixels_tab]] and click **Setup Pixel**.[^1]
2. Choose to install directly on your website and copy the Base Pixel code.
3. Paste it into the `<head>` of every page.[^2] Do not edit it: Quora warns that changed code stops conversions from being recorded.[^1]
4. If a form, quiz or checkout runs on another domain, install the Base Pixel there too.[^1]

The code creates a `qp` function, loads `https://a.quora.com/qevents.js`, and then calls `qp('init', '<pixel ID>')` and `qp('track', 'ViewContent')`. RudderStack's open-source integration shows the same steps.[^3]

## Google Tag Manager

**Setup Pixel** also offers Google Tag Manager.[^1] You need the pixel ID, which is the second value in the `init` call, and a Quora Pixel tag that fires on all pages. Add your [event tags](doc:quora-ads/setup/track-events) separately; do not reuse the all-pages trigger for them.

## Check it

On the Pixels & Events tab, **Occurrences in Past 15 Minutes** shows how often each pixel fired. If one reads **Inactive**, trigger it yourself, wait about two minutes and look again.[^2] This counts pixel fires from any visitor, not conversions credited to ads.

## Single-page sites

The pixel watches the browser's history. On every `pushState`, `replaceState` or back-button change to a new URL, it sends `ViewContent` by itself.[^4] So on a site built with React, Vue or similar:

- You do not need your own `ViewContent` call on route changes. The script drops a second one for the same URL.[^4]
- Sites that rewrite the URL for filters or scroll position will send extra views. To turn the automatic views off, set `window.qp.disablePushState = true` after the Base Pixel code. This switch is in the script, but we found no public Quora documentation for it.

## Two pixels on one page

Loading the same pixel ID twice does no harm by itself, because the script ignores a second `init` with an ID it already has. Two **different** IDs both stay active, and every event goes to both accounts.[^4] That is useful for an agency handover, and a surprise if an old ID was left in a theme.

## Content Security Policy

The script loads from `https://a.quora.com`[^3] and reports by image request to `https://q.quora.com`.[^4] Allow the first in `script-src` and the second in `img-src`. The Base Pixel is an inline script, so it also needs whatever nonce or hash your policy uses for those.
