---
title: Add scripts and tags
summary: Scripts go in through the page component or a client library, deployed by a developer; Edge Delivery sites load them from a consent-gated file instead.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/page/v3/page/customheaderlibs.html
    quotes:
      - 'Create overlay of this file to include custom client libs in the page header'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/page/v3/page/footer.html
    quotes:
      - '<sly data-sly-include="customfooterlibs.html"></sly>'
      - 'cq/cloudserviceconfigs/components/servicecomponents'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/page/v3/page/head.html
    quotes:
      - '<sly data-sly-include="customheaderlibs.html"></sly> <sly data-sly-call="${headlibRenderer.headlibs @'
  - url: https://developer.adobe.com/experience-manager/reference-materials/6-5/javadoc/com/day/cq/wcm/api/WCMMode.html
    quotes:
      - 'The WCM is disabled. This is usually the case on a ''publish'' instance'
      - 'The WCM is in edit mode. This is the normal case for authoring instances'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/full-stack/clientlibs
    quotes:
      - 'Client libraries must be located under /apps.'
      - 'js.txt: Use this file name to generate a JavaScript file.'
      - 'the servlet allows for the content to be read via /etc.clientlibs/ if the allowProxy property is set to true'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/authoring/page-editor/templates
    quotes:
      - 'From the Template Editor, select Page Information from the toolbar, then Page Policy to open the dialog.'
      - 'These client-side libraries include stylesheets and javascript to be loaded with the template and pages created with that template.'
      - 'Publication of the changes is needed for visitors to see the changes.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/page
    quotes:
      - 'JavaScript is added at the body end and the CSS is added to the page head.'
      - 'This defines the JavaScript Client library categories to load in the page head.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/sites/administering/integration/external-providers
    quotes:
      - 'From the left pane, expand Cloud Services Configurations.'
      - 'Double-click Generic Analytics Snippet to open the page'
      - 'Do not enclose scripts in script tags.'
      - 'Open the Page Properties from sidekick, then the Cloud Services tab.'
      - 'the service is inherited by those as well'
      - 'Without this, none of the services (Generic, Analytics, Target, and so on) will work.'
  - url: https://www.aem.live/developer/anatomy-of-a-project
    quotes:
      - 'Google Tag Manager or other 3rd party scripts to your head.html file is strongly advised against due to performance impacts'
      - 'only imports consented.js, where all martech'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/scripts/consent-check.js
    quotes:
      - 'By default consent is declined, so consented scripts (analytics, martech, etc.)'
      - '?consent=accept grant consent (loads consented.js)'
  - url: https://github.com/adobe/helix-website/blob/main/scripts/scripts.js
    quotes:
      - 'return import(''./delayed.js''); }, 3000);'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/caching
    quotes:
      - 'by default, cached by the browser for five minutes, based on the cache-control header emitted by the Apache layer. The CDN also respects this value.'
      - 'If a caching issue is suspected, you should republish the pages in question'
      - 'The Adobe CDN is not flushed when Dispatcher is invalidated.'
      - 'any changes manifest as new files with a unique path'
      - 'Strict clientlib versioning is enabled by default in AEM as a Cloud Service.'
      - 'publishing or unpublishing pages clears the content from the Dispatcher cache'
      - 'Find the OSGi Config for Adobe Granite HTML Library Manager'
      - 'Check the checkbox so you enable Strict Versioning'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/head.html
    quotes:
      - 'script-src ''nonce-aem'' ''strict-dynamic'''
  - url: https://www.aem.live/docs/csp-strict-dynamic-cached-nonce
    quotes:
      - 'will allow the execution of only those scripts which have the correct nonce value at top level (nonce component) and any script loaded by these and their descendants client-side'
      - 'you must add the nonce attribute marker (nonce="aem") to the scripts you trust in HTML'
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-41643
    quotes:
      - 'Verify that the URL contains only ?wcmmode=disabled.'
order: 1
---

First find out how the site is built, because the two kinds share nothing here:

- **AEM Sites** pages are built from components, on AEM as a Cloud Service, 6.5 or 6.5 LTS. Scripts go in the page component.
- **Edge Delivery Services** sites have a GitHub repository with `head.html` and a `scripts` folder. Scripts go in the consented file.

In both, adding a script normally means a code change and a deployment. AEM 6.5 also has [a field for snippets](#aem-65-snippet-from-the-interface). If marketing needs to add tags without that, deploy a tag manager once.

## AEM Sites: the page component

The Core Components page has two empty files meant for this, `customheaderlibs.html`[^1] and `customfooterlibs.html`.[^2] If your site's page component inherits from the Core Components page, add a file with the same name to yours:

`/apps/mysite/components/page/customheaderlibs.html`

```html
<sly data-sly-test="${wcmmode.disabled}">
    <script async src="https://example.com/tag.js"></script>
</sly>
```

- `wcmmode.disabled` is normally true on the publish servers and false in the authoring editor,[^4] so the tag stays out of the editor.
- The header file is included before the site's own client libraries.[^3]
- Check that your component does not already have this file. If it does, add to it instead of replacing it.

## AEM Sites: a client library

Use this for JavaScript you write yourself.

1. Create a `cq:ClientLibraryFolder` under `/apps/mysite/clientlibs` with a category such as `mysite.tags`. Put your script in it, and list the script's file name in a file called `js.txt`.[^5]
2. Set `allowProxy` to `true`. Client libraries have to live under `/apps`, and this property is what lets visitors load them, through the address `/etc.clientlibs/`.[^5]
3. Edit the page template and open **Page Information → Page Policy**.[^6]
4. Add the category to **Client Libraries JavaScript Page Head** to load it in the `<head>`, or to **Client Libraries** to load it at the end of the body.[^7]
5. Publish the template and its policy. Until then only authors see the change.[^6]

The libraries load on pages made from that template.[^6] Other templates need the same change, unless they share the policy.

## AEM 6.5: snippet from the interface

AEM 6.5 has a **Generic Analytics Snippet** in the Tools console, under **Cloud Services Configurations**. You attach it to a page on the **Cloud Services** tab of the page properties, and child pages inherit it. Adobe's steps are written for the old classic interface. Paste the code without `<script>` tags. It works only if the page component includes AEM's cloud service components,[^8] which the Core Components page does.[^2]

## Edge Delivery Services

Adobe advises strongly against putting marketing scripts in `head.html`, because they slow the page. They belong in `consented.js`, which loads only after the visitor has agreed:[^9]

```js
import { loadScript } from './aem.js';

loadScript('https://example.com/tag.js', { async: '' });
```

The boilerplate's `consent-check.js` is a placeholder that **always declines**. Until you connect a real consent tool to it, nothing in `consented.js` runs. Add `?consent=accept` to the address to test it.[^10]

Some projects have a `delayed.js` instead, which loads on a timer. Adobe's own documentation site for Edge Delivery is one.[^11] Check whether anything asks for consent before you add a tag there.

## Caching

A change to the page component changes the HTML, and cached HTML keeps the old version. On AEM as a Cloud Service, the browser and the CDN keep HTML for five minutes by default. The Dispatcher holds its own copy. If a page stays old for longer, republish it. That clears the Dispatcher but not the CDN, so allow for the five minutes again.[^12]

On the Cloud Service, a client library gets a new address whenever it changes, so it does not go stale. This depends on a setting called **Strict Versioning**, which is on by default there but has to be switched on in the local SDK.[^12] The switch is in the **Adobe Granite HTML Library Manager** configuration.[^12] On 6.5, ask a developer whether it is on.

Never print visitor-specific values into the page. The first visitor's values are cached and served to everyone.

## Content-Security-Policy

Edge Delivery's boilerplate includes a policy built on a nonce.[^13] It allows scripts that carry the nonce, and whatever those scripts load. A tag added from `consented.js` passes. A `<script>` pasted into the HTML needs `nonce="aem"`.[^14]

## Check that it is live

Test the published site. In the author environment the tag is off by design, except in **View as Published**, which adds `?wcmmode=disabled` to the address.[^15] The tag runs there and can send your own previews to your reports.

Search the page source for the tag's address. If it is missing, you may be looking at a [cached page](doc:adobe-experience-manager/troubleshoot/events-not-firing#the-page-is-an-old-copy).
