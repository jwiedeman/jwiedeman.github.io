---
title: Add scripts and tags
summary: DX Core has a Marketing Tags app for editors; in the Community Edition, include the script in the FreeMarker page template.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/marketing-tags-app/
    quotes:
      - 'The app allows you to create tags and place them on pages.'
      - 'To function correctly, your page templates should contain these areas.'
      - 'Use info.magnolia.marketingtags.model.ScriptsAreaModel for tag insertion.'
      - 'scriptsArea.ftl assigns the model and inserts the marketing tags into the HTML.'
      - '[#if (cmsfn.publicInstance || tag.activeAuthor!false) && tag.content?has_content]'
      - 'Check the box to insert the tag on pages also on the author instance.'
      - 'head: inside the <head> element'
      - 'Publish the tags from the author instance to the public instance.'
      - 'Check the Insert in subpages box to insert the tag on all pages in a site branch.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/marketing-tags-module/
    quotes:
      - 'The Marketing Tags module is a DX Core module.'
      - 'If you work with the Community Edition you can include code snippets on your pages as resource files.'
      - 'Use the Freemarker include directive in your template script'
      - 'Available on SPA/Headless Yes'
      - 'gtag(‘js’, new Date());'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/Privacy-module/GDPR-and-cookies/
    quotes:
      - 'If you do not link a cookie definition to a marketing tag, the marketing tag is always set following the marketing tag definition.'
      - 'The cookie consent isn’t checked.'
      - 'By adding or not adding the code snippet, you can control whether the cookie is set or not.'
      - 'when the cookieConsent_status cookie has any value'
      - 'In the Cookies tab, click Add:'
  - url: https://docs.magnolia-cms.com/product-docs/Apps/List-of-apps/Cookies-app/
    quotes:
      - 'cookiesConsent cookieconsent_status Stores the cookie consent decision of the website visitor.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/cmsfn/
    quotes:
      - 'Checks whether content is requested on the public instance.'
      - 'Checks whether the content is requested in the page editor in edit mode on author instance.'
  - url: https://docs.magnolia-cms.com/product-docs/Developing/headless/spa-development/editor-context-of-an-SPA-page/
    quotes:
      - 'You can then use the following properties to get the status:'
      - 'magnoliaContext.isMagnolia'
  - url: https://docs.magnolia-cms.com/product-docs/administration/security/
    quotes:
      - 'CSP configuration is mandatory for production deployments.'
      - 'Per-site configuration (recommended)'
  - url: https://docs.magnolia-cms.com/product-docs/Administration/Architecture/Request-processing-and-filters/csp/
    quotes:
      - 'Previous to Magnolia 6.4.2, setting the Content-Security-Policy header was a global configuration applied to all sites'
      - 'cspHeaderValue'
order: 1
---

## DX Core: Marketing Tags app

Editors paste the script in the **Marketing Tags** app, choose its pages and publish the tag. **Insert in subpages** covers a whole branch of the site.[^1]

It works only if the page templates contain the areas it fills:[^1]

| Area | Position |
|---|---|
| `headerScripts` | In the head |
| `bodyBeginScripts` | Start of the body |
| `bodyEndScripts` | End of the body |

A developer adds these once to the page definition, using the module's model class `info.magnolia.marketingtags.model.ScriptsAreaModel`.[^1] If a published tag does not appear, check for missing areas first.

The supplied script prints a tag only on public instances, unless **Active on author** is checked.[^1] Leave that off outside testing, or editors' work shows up in your data.

## Tie a tag to consent

A tag ignores consent until you link it to a cookie. Define the cookie in the **Cookies** app, then open the tag, choose **Edit tag** and add it on the **Cookies** tab.[^3]

The cookie's consent setting is a regular expression that is compared with the visitor's stored choice. The default, `.+`, matches any stored value.[^3] If your banner stores the word "rejected", that also counts as consent, so set an expression that matches only the choices you accept.

Two more traps:

- Magnolia's own pages spell the consent cookie both `cookieConsent_status`[^3] and `cookieconsent_status`.[^4] Check the definition in your Cookies app and make the banner write exactly that.
- The decision is made on the server, by adding or leaving out the snippet.[^3] A visitor who accepts on the first page gets the tag on the next page load, not at once.

## Community Edition: page template

The Marketing Tags module belongs to DX Core.[^2] Put the code in the template script of your page:

```html
<head>
  [@cms.page /]
  <title>${content.title!}</title>
  [#if cmsfn.publicInstance]
    <script async src="https://example.com/tag.js"></script>
  [/#if]
</head>
```

Test for the public instance, as here.[^5] Edit mode is only one state of the author instance, so checking for that alone lets the tag through in others.

If you have several page templates, keep the snippet in one file and load it with FreeMarker's `[#include]`, which is also what Magnolia suggests.[^2] Do not copy the sample on that page as it stands: its quotation marks are typographic,[^2] so the code will not run.

## Headless sites

The script belongs in the front end that shows the pages. Magnolia lists the Marketing Tags module as available for headless sites.[^2] The insertion it documents is a FreeMarker script, though,[^1] which a separate front end does not run, so plan to print the tags yourself. Skip them inside Magnolia's page editor. In version 1 of the front-end SDK, `magnoliaContext.isMagnolia` tells you that the page is open there, in edit or preview mode.[^6]

## Content Security Policy

Magnolia calls a policy mandatory for production and recommends setting it per site.[^7] Per-site policies need 6.4.2 or later and go in the site definition of the multisite module as `cspHeaderValue`; before that there was one global header.[^8] Add the tag's host to `script-src`, and to `connect-src` if it sends data. Ask for this along with the tag, because different people often manage the two.

## Check that it works

Look for `tag.js` in the source of a page on the public instance. Then open the same page on the author instance and confirm that it is missing. If the public page is unchanged, see [the change is published but the live page is old](doc:magnolia/troubleshoot/common-problems#published-but-the-live-page-is-old).
