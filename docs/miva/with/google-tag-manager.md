---
title: Google Tag Manager on Miva
summary: Miva supplies the container loader and a full data layer as two JavaScript Resources; Cloudflare's tag gateway loads the container a second time.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.miva.com/hc/en-us/articles/37874441961364-Google-Analytics-4
  - https://github.com/mivaecommerce/google-analytics/blob/main/install/miva-import.xml
  - https://support.miva.com/hc/en-us/articles/41536582867348-JavaScript-Resources
---

Do not paste the container snippet into a template. Miva's GA4 import adds two resources under **[[fact:miva#js_resources_path]]**, both Global and both in the `head_tag` group:

| Resource | Job |
|---|---|
| `GTM-head-tag` | Loads the container. Replace `GTM-XXXXXX` with your ID |
| `GTM-dataLayer` | Pushes page, product, basket and order data, with GA4 event names |

The data layer is useful for any tag, not only GA4. A Meta or Microsoft tag can use the same `purchase` event and `ecommerce` values.

## Double loading with Cloudflare

Cloudflare's Google Tag Gateway can insert the container itself. If it does, disable `GTM-head-tag`, or the container loads twice. Leave `GTM-dataLayer` on, because Cloudflare does not replace it. Without the gateway, keep both on.

Also remove any older container code from the head or Global Header templates, and any tracking module from before GA4.

## Before you edit the data layer

- It is a Miva template, not plain JavaScript. It uses `mvt` tags that run on the server, so copying it from the page source and pasting it back loses the logic.
- Running Miva's import again deletes and recreates both resources. Your container ID and any edits are lost. Put your own pushes in a separate resource.
- A store whose theme has no `head_tag` group prints neither resource. See [Add scripts and tags](doc:miva/setup/add-scripts).
