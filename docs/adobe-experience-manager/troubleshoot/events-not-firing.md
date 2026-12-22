---
title: Events not firing
summary: "Tracking faults that come from AEM itself: the author environment, cached HTML, a data layer that is off, empty template values and Edge Delivery's consent gate."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.adobe.com/experience-manager/reference-materials/6-5/javadoc/com/day/cq/wcm/api/WCMMode.html
    quotes:
      - 'The WCM is disabled. This is usually the case on a ''publish'' instance'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/authoring/page-editor/templates
    quotes:
      - 'Publication of the changes is needed for visitors to see the changes.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/caching
    quotes:
      - 'The cache key for CDN resources contains the full request url, including query parameters'
      - 'If a caching issue is suspected, you should republish the pages in question'
      - 'the CDN will remove common marketing related query parameters'
      - 'The Adobe CDN is not flushed when Dispatcher is invalidated.'
      - 'by default, cached by the browser for five minutes, based on the cache-control header emitted by the Apache layer. The CDN also respects this value.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration
    quotes:
      - 'When a request URL contains one or more parameters that are not ignored, the page is not cached.'
      - 'all query parameters are ignored and only known or expected query parameters are exempt'
      - 'When a parameter is ignored for a page, the page is cached the first time that the page is requested.'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/DATA_LAYER_INTEGRATION.md
    quotes:
      - 'The data layer is disabled by default.'
      - 'When the data layer is enabled, the body element has a data-cmp-data-layer-enabled attribute.'
      - 'in the custom component HTL add the data-cmp-clickable attribute to the element to be tracked'
      - 'Experience Fragment | Form button | Core Form container |'
      - 'Quick Search | Separator |'
      - 'Download | Embed |'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/scripts/datalayer/v1/datalayer.js
    quotes:
      - 'document.querySelectorAll("[data-cmp-clickable]")'
      - 'document.addEventListener("DOMContentLoaded", onDocumentReady);'
  - url: https://github.com/adobe/htl-spec/blob/master/SPECIFICATION.md
    quotes:
      - 'For style and script contexts, it is mandatory to set a context. If the context isn''t set, the expression shouldn''t output anything.'
      - '<script>var bar=''${someText @ context="scriptString"}'';</script>'
      - 'Disables escaping and XSS protection completely.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/embed
    quotes:
      - 'Any unsafe tags such as scripts will be filtered from the entered HTML and will not be rendered on the resulting page.'
  - url: https://github.com/adobe/aem-boilerplate/blob/main/scripts/consent-check.js
    quotes:
      - 'By default consent is declined, so consented scripts (analytics, martech, etc.)'
      - '?consent=accept grant consent (loads consented.js)'
  - url: https://www.aem.live/docs/csp-strict-dynamic-cached-nonce
    quotes:
      - 'you must add the nonce attribute marker (nonce="aem") to the scripts you trust in HTML'
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-35136
    quotes:
      - 'query parameters such as utm, gclid, and fbclid get removed during redirects'
      - 'Update Dispatcher redirect rules to preserve query parameters using QSA'
      - 'set reqProperty: url instead of reqProperty: path'
order: 2
---

This page covers causes that come from AEM. For consent tools, ad blockers and tag settings, start with [events not firing](doc:concepts/tracking/events-not-firing).

Open the **published** page and search its source for the tag's address. That splits the problem in two.

## The tag is not in the page source

### You are looking at the author environment

Tags are normally wrapped in a test for `wcmmode.disabled`, which is usually true only on publish servers.[^1] Test on the public address.

### The code or policy was not published

A tag that comes from a client library in the page policy reaches visitors only when the changed template policy is published,[^2] even though authors see it at once. Pages made from other templates do not have it at all.

### The page is an old copy

The CDN and the browser keep HTML for five minutes by default on the Cloud Service, and the Dispatcher has its own copy.[^3] To look past them, add a made-up parameter, such as `?check=1`:

- The CDN treats the new address as a different page.[^3]
- The Dispatcher skips its cache too, unless it has been told to ignore that parameter.[^4] Adobe recommends ignoring every parameter the site does not use, and on a site set up that way the test proves nothing about the Dispatcher.[^4]
- Do not use a name such as `utm_test`. The CDN may remove it.[^3]

If the tag appears with the parameter, republish the page and wait for the CDN's copy to expire. Publishing does not clear the CDN.[^3]

### Someone pasted the tag into an Embed component

The HTML option of the Embed component filters scripts out, so they never reach the page.[^8] Use one of the [supported ways](doc:adobe-experience-manager/setup/add-scripts).

## The tag loads but events are missing

### The data layer is off

Core Components send nothing until a developer enables the data layer. Look for `data-cmp-data-layer-enabled` on the `<body>` element.[^5] If it is there and Tag Manager still sees no events, the layer has [a different name](doc:adobe-experience-manager/with/google-tag-manager).

### Some clicks are never sent

`cmp:click` comes only from elements that have the `data-cmp-clickable` attribute, and custom components need it added by hand.[^5] The script also looks for them once, when the page has finished parsing.[^6] Anything added later, such as search results or a "load more" list, has no listener. Push those events from the code that adds the content.

Forms, downloads and search are not in Adobe's list of components that support the data layer.[^5] Track them with your tag manager's own triggers or with custom code.

### Values are empty

AEM's template language prints nothing inside a `<script>` unless the expression names a context.[^7] For example:

```html
<!-- prints an empty string -->
<script>var title = '${currentPage.title}';</script>

<!-- works -->
<script>var title = '${currentPage.title @ context="scriptString"}';</script>
```

Do not fix it with `context='unsafe'`. That turns off all protection against script injection,[^7] so a quote mark in a page title can break the script, and a hostile value can run code.

## Campaigns are missing from reports

On the Cloud Service, a redirect can drop `utm` parameters and click IDs before the visitor's browser reaches the landing page. Those visits are then credited to the referring site, or to direct traffic if there is none. In a Dispatcher redirect, add the `QSA` flag. In a CDN redirect, use `reqProperty: url` instead of `path`.[^11]

If your redirect rules or server code need to read the parameters, set `removeMarketingParams: false` in the CDN configuration, and expect [more pages to miss the cache](doc:adobe-experience-manager/troubleshoot/slow-loading#campaign-links-skip-the-cache). JavaScript tags do not need this. They read the address in the browser, which the CDN does not change.

## Edge Delivery Services

- **Nothing in `consented.js` runs.** The boilerplate's consent check always declines until you connect a consent tool. Add `?consent=accept` to test.[^9]
- **The console shows a Content-Security-Policy error.** A script written into the HTML needs `nonce="aem"`.[^10]
