---
title: Install the pixel
summary: Copy the Base Pixel from the Pixels & Events tab into the head of every page, or add Quora's GTM template on all pages, then check the tab's 15-minute counter.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010466208-How-do-I-install-the-Quora-pixel
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360027248791-How-do-I-install-the-Quora-pixel-using-Google-Tag-Manager
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010302987-Is-it-necessary-to-install-the-Base-Pixel-on-every-page-of-my-website
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360025398191-What-are-Quora-s-Content-Security-Policy-CSP-details
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010303387-About-the-Quora-Pixel
  - https://www.twilio.com/docs/segment/connections/destinations/catalog/quora-conversion-pixel
order: 1
---

The Quora Pixel has two parts. The **Base Pixel** goes on every page. **Event Pixels** fire on conversions; see [track conversions](doc:quora-ads/setup/track-events). Without the Base Pixel on every page, audiences are undercounted, conversions are underreported, events report nothing even when marked Active, and conversion-optimized bidding is unavailable.

## Manual install

1. Open the [[fact:quora-ads#pixels_tab]].
2. Click **Setup Pixel**, then **Next**. **Install Manually** is selected.
3. Click the Base Pixel code to copy it.
4. Paste it between `<head>` and `</head>` on every page.

The code defines a `qp` function, loads Quora's script and calls `qp('init', '...')` with your pixel ID, a long string of letters and numbers. Do not edit it; Quora warns that altered code stops working.

## Google Tag Manager

1. On the Pixels & Events tab, click **Setup Pixel**, choose **Install with a Partner**, then **Next**, and copy your pixel ID.
2. In GTM, open **Tags → New → Tag Configuration → Community Template Gallery** and add **Quora Pixel**.
3. Paste the ID into **Quora Pixel ID**, choose **Page View**, and trigger it on all pages.
4. Save and publish.

Other tag managers can load the code as a custom HTML tag.

## Check it

The Pixels & Events tab counts how many times each pixel fired in the last 15 minutes, from any source. Load a page, wait at least two minutes and check for a non-zero count. The Base Pixel's count is shown in the bottom left. Conversions credited to campaigns appear separately, on the **Manage Ads** tab, and can take up to an hour.

## Content Security Policy

If your site sends a CSP header, Quora asks you to allow `https://*.quora.com` in `default-src`, or for a stricter policy, in `img-src` and in `script-src` together with `'unsafe-eval' 'unsafe-inline'`. Those last two weaken your policy for every script, which is worth raising with whoever owns it.

## Next

Add [Event Pixels](doc:quora-ads/setup/track-events), then the [Conversion API](doc:quora-ads/setup/server-side).
