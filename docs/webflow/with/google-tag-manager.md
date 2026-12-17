---
title: Google Tag Manager on Webflow
summary: Webflow's Google tag field accepts a GTM- ID on any plan, so pasting the container code is only needed for page-level or special setups.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/13739349
  - https://webflow.com/integrations/google-site-tools-for-webflow
  - https://webflow.com/blog/google-tag-gateway-now-on-webflow
  - https://help.webflow.com/hc/en-us/articles/57073546994195
---

There are three ways to load a container. Use one.

| Method | Plan | Choose it when |
|---|---|---|
| **Site settings → Apps & Integrations → Google tag**, paste the `GTM-` ID | Any, including free | Default. Goes through Google tag gateway |
| Google site tools app, published by Webflow | Check the app listing | You also want GA4 and Search Console figures inside the Designer |
| Container code in **Custom code** | Paid | You want the container on some pages only, or a different container on staging |

The native field accepts more than one ID. Adding both a `GTM-` ID and the `G-` ID that the container already loads counts every page view twice.

## Moving from pasted code

Add the ID to the native field, then remove both halves of the old snippet: the head script and the `<noscript>` block. Publish to the `webflow.io` address first and check it with Tag Assistant.

## Limits

- The site tools app asks for read and write access to forms, custom code, site data and publishing. That is more than a tag needs.
- Webflow has no field directly after `<body>`. A pasted `<noscript>` block ends up in the footer, so Search Console verification through Tag Manager can fail. Use Webflow's own verification field.
- Webflow documents its store events for the [Google Analytics](doc:webflow/with/google-analytics) and [Meta](doc:webflow/with/meta-ads) integrations only. It does not document a data layer for Tag Manager, so plan on writing those pushes yourself.
