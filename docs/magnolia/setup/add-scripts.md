---
title: Add scripts and tags
summary: DX Core has a Marketing Tags app for editors; in the Community Edition, include the script in the FreeMarker page template.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/marketing-tags-app/
  - https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/marketing-tags-module/
  - https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/cmsfn/
  - https://docs.magnolia-cms.com/product-docs/administration/security/
order: 1
---

## DX Core: Marketing Tags app

Editors paste the script in the **Marketing Tags** app, place it on pages and publish it. The app can also link a tag to a cookie from the Cookies app, for consent.

It works only if the page templates contain the areas it fills:

| Area | Position |
|---|---|
| `headerScripts` | In the head |
| `bodyBeginScripts` | Start of the body |
| `bodyEndScripts` | End of the body |

A developer adds these once to the page definition, using the module's model class `info.magnolia.marketingtags.model.ScriptsAreaModel`. If a published tag does not appear, check for missing areas first.

The supplied script prints a tag only on public instances, unless the tag is also marked active on author. Leave that off, or editors' work shows up in your data.

## Community Edition: page template

The Marketing Tags module is not included. Put the code in the template script of your page:

```html
<head>
  [@cms.page /]
  <title>${content.title!}</title>
  [#if cmsfn.publicInstance]
    <script async src="https://example.com/tag.js"></script>
  [/#if]
</head>
```

Test for the public instance, as here. Edit mode and preview are only two states of the author instance, so checking for those alone can let a tag through.

If you have several page templates, keep the script in one file and load it with FreeMarker's `[#include]`.

## Headless sites

When a separate front end reads content through Magnolia's API, the script belongs in that front end. The Marketing Tags module is listed as available for headless sites, but your front end still has to print the tags. Skip them when the page is open in Magnolia's visual editor.

## Content Security Policy and caching

Magnolia treats a policy as mandatory for production and recommends setting it for each site. Add the tag's host to `script-src`, and to `connect-src` if it sends data. Ask for this change along with the tag, because the two are often managed by different people.

After publishing, flush the cache if old pages still lack the tag, and do not print visitor data in templates.

## Check that it works

Look for `tag.js` in the source of a page on the public instance. Then open the same page on the author instance and confirm that it is missing.
