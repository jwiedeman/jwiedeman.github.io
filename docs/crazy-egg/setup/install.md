---
title: Install
summary: Add your account's tracking script just before the closing head tag on every page, or use the Crazy Egg template in Google Tag Manager with your account number; one script covers all your domains.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.crazyegg.com/knowledge-base/how-to-manually-install-crazy-egg/
  - https://support.crazyegg.com/knowledge-base/google-tag-manager-installation-guide/
  - https://support.crazyegg.com/knowledge-base/troubleshooting-content-security-policy-csp/
  - https://support.crazyegg.com/knowledge-base/track-multiple-domains-under-one-account/
  - https://plugins.svn.wordpress.org/crazyegg-heatmap-tracking/trunk/crazyegg-heatmap-tracking.php
order: 1
---

The tracking script is the same for every page and every domain in your account. Without it, heatmap reports stay empty, recordings are not captured, and A/B tests and surveys do not run.

## Add the script

Use one method.

| Method | How |
|---|---|
| Page code | Copy your account's script from Crazy Egg and paste it on the line just before `</head>`. If your header is a shared file, once is enough; otherwise add it to every page |
| Google Tag Manager | **Add a New Tag → Tag Configuration → Crazy Egg**. Enter your **Account Number** from Crazy Egg's GTM install page, leave **Snapshot Name** blank, trigger on all pages, then submit and publish |
| Site builder | The picker on this page shows the steps for each builder. Crazy Egg also maintains an official WordPress plugin |

The script loads a file from `script.crazyegg.com/pages/scripts/`, named after your account number padded to eight digits: account `123456` loads `.../0012/3456.js`. That is how Crazy Egg's own WordPress plugin builds it, and it is useful for spotting a wrong account in page source. Copy the real script rather than building it.

In Google Tag Manager you need publish rights, and the container on the site must be the one you edited. Search the page source for your `GTM-XXXXXXX` ID to check.

## Content Security Policy

Add `*.crazyegg.com` to each of these directives your policy uses: `default-src`, `script-src`, `connect-src`, `style-src`, `frame-src` and `img-src`. Allow `blob:` in `worker-src` or `child-src`; if you cannot, the `*.crazyegg.com` entry in `frame-src` lets Crazy Egg fall back to a hosted iframe.

Surveys and call-to-action pop-ups also need `'unsafe-inline'` in `style-src`, `user-images.crazyeggcdn.com` in `img-src` for uploaded images, and `fonts.googleapis.com` and `fonts.gstatic.com` for Google Fonts.

## Next

1. Create a heatmap report for a page, or turn on [recordings](doc:crazy-egg/setup/recordings).
2. Check [masking](doc:crazy-egg/setup/masking) before recording pages with personal data.
3. Block your own [IP address](doc:crazy-egg/setup/recordings#keep-your-own-visits-out) so staff visits do not use up the allowance.
