---
title: Google Tag Manager on Duda
summary: Enter the GTM- ID in Google Tools, not in Head HTML; the integration is served first-party and depends on the default data layer name.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.duda.co/hc/en-us/articles/26519964239767
  - https://support.duda.co/hc/en-us/articles/26519250445079
  - https://support.google.com/tagmanager/answer/14855153
---

Enter the container ID at **[[fact:duda#google_tools_path]]** and republish.

## Why not paste the snippet

- Pasted containers do not go through Google tag gateway. The native field does.
- Duda has no field directly after `<body>`, where Google wants the `<noscript>` half, and Head HTML does not keep iframes.
- The same container in two places can make Google's verification fail, and fires every tag twice.

## Limits of the native field

- **Keep the data layer name `dataLayer`.** Duda says the integration depends on it, so a container set up with a custom name will not work.
- **Tags run only on the published site.** Publish before you use Tag Manager's preview mode.
- **Set up consent in the container.** A consent app that blocks scripts on the page may not control tags that the container loads.

## Store data

Duda documents the Native Store's events for [Google Analytics](doc:duda/with/google-analytics) and [Meta Pixel](doc:duda/with/meta-ads). It does not document a data layer for other tags. If you need purchase values in the container, place a test order and look in Tag Manager's preview before you promise the report.

If GA4 is already in Google Tools, do not add a second GA4 tag with the same ID in the container.
