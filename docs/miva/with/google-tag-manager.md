---
title: Google Tag Manager on Miva
summary: Miva supplies the container loader and a full data layer as two JavaScript Resources. Import those instead of pasting the snippet into a template.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/mivaecommerce/google-analytics/main/install/miva-import.xml
    quotes:
      - '<JavaScriptResource_Delete code="GTM-head-tag"/>'
      - '<JavaScriptResource_Delete code="GTM-dataLayer"/>'
      - '<JavaScriptResourceXGroup_Assign code="GTM-head-tag" group_code="head_tag"/>'
      - '<JavaScriptResourceXGroup_Assign code="GTM-dataLayer" group_code="head_tag"/>'
      - '''GTM-XXXXXX'''
      - '<mvt:elseif expr="l.settings:page:code EQ ''INVC''">'
  - url: https://docs.miva.com/release-notes/miva10/miva-10-07-00-feature-list/
    quotes:
      - 'Shadows now natively supports Google Analytics 4 via Google Tag Manager.'
      - 'Existing Google Analytics module has been deprecated'
  - url: https://developers.cloudflare.com/google-tag-gateway/
    quotes:
      - 'If you already have a GTM script on your website, this First Party Tag will override the existing script.'
  - url: https://docs.miva.com/developer/miva-master-class/optimized-miva-code/
    quotes:
      - '<mvt:if expr="g.NoTagManager NE 1">'
      - 'Load tracking scripts conditionally to allow testing without scripts being loaded'
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/css-js-resources/
    quotes:
      - 'That resource group must be output in a template that gets rendered on the page.'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/mmt/js/GTM-dataLayer.json
    quotes:
      - '"active": false'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/mmt/js/GTM-head-tag.json
    quotes:
      - '"active": false'
  - url: https://docs.miva.com/release-notes/miva26/miva-26-03-00-feature-list/
    quotes:
      - 'GTM container snippet should output after the data layer in head_tag'
---

Do not paste the container snippet into a template. Miva's theme framework, Shadows, has supported Tag Manager since version 10.07,[^2] so look first under **[[fact:miva#js_resources_path]]** for two resources. If they are missing, Miva's GA4 import file adds them, both Global and both in the `head_tag` group.[^1]

| Resource | Job |
|---|---|
| `GTM-head-tag` | Loads the container. Replace `GTM-XXXXXX` with your ID |
| `GTM-dataLayer` | Pushes page, product, basket and order data, with GA4 event names |

Both must be active. Shadows ships with both switched off, the data layer[^6] and the loader,[^7] so finding them in the list is not enough. Since version 26.03 Shadows prints the data layer before the loader.[^8] The import file adds them in the opposite order. [Google Analytics on Miva](doc:miva/with/google-analytics) covers the import steps and the events.

The data layer is useful for any tag, not only GA4. A Meta or Microsoft tag can use the same `purchase` event, which is pushed on the `INVC` page,[^1] and the same `ecommerce` values.

## One loader only

If the container is loaded twice, tags can fire twice. Look for these:

- container code left in the head or header templates by an earlier developer
- the old Google Analytics module, which is deprecated[^2]
- Cloudflare's Google tag gateway, which can insert the container itself

Cloudflare says its tag overrides a container script that is already on the site.[^3] Do not rely on that. After you turn the gateway on, load a page in Tag Manager's preview and check that one page view is recorded. If there are two, switch off `GTM-head-tag`. Leave `GTM-dataLayer` on, because the gateway delivers the container and knows nothing about your products. [Duplicate events](doc:concepts/tracking/duplicate-events) has more ways to check.

## Before you edit the data layer

- It is a Miva template, not plain JavaScript. It uses `mvt` tags that run on the server,[^1] so copying it from the page source and pasting it back loses the logic.
- Running Miva's import again deletes and recreates both resources.[^1] Your container ID and any edits are lost. Put your own pushes in a separate resource.
- A store whose theme does not print the `head_tag` group outputs neither resource.[^5] See [Add scripts and tags](doc:miva/setup/add-scripts).

## Test a page without tags

Miva suggests a condition around tracking code, so that you can load a page without it.[^4] Its example wraps the container's `noscript` part. The pattern is:

```html
<mvt:if expr="g.NoTagManager NE 1">
  <!-- tracking code -->
</mvt:if>
```

With this in place, adding `NoTagManager=1` to the address leaves the code out. Miva's import does not include the condition, so you would add it to `GTM-head-tag` yourself.
