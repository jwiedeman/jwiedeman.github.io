---
title: Add scripts and tags
summary: Put scripts in the base template or a head contribution, skip them in preview, and replace the old cmsRequest check, which newer versions no longer have.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/build/web-application/head-contributions
    quotes:
      - 'The top-level component is responsible for rendering the main HTML structure, including the head and body elements.'
      - 'Use to prevent duplicate contributions when multiple components add the same element'
      - 'You must explicitly include or exclude categories when rendering head contributions.'
      - 'wrap the element in an hst:headContribution tag'
  - url: https://docs.content.bloomreach.com/frontend/standard-components/jsp-code-to-find-out-whether-a-request-is-a-preview-or-cms-request
    quotes:
      - 'Returns true if the request is for preview content through a preview mount.'
      - 'This includes Experience manager requests, but is not limited to them.'
      - 'hstRequest.requestContext.preview'
      - '<@hst.defineObjects/>'
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/minor-version-upgrades/v14/upgrade-14.5-to-14.6
    quotes:
      - 'In version 14.6.3, the deprecated method HstRequestContext#isCmsRequest was removed.'
      - 'replace it with #isChannelManagerPreviewRequest'
  - url: https://freemarker.apache.org/docs/dgui_template_exp.html
    quotes:
      - 'an error will occur and abort the template processing if you try to access a missing variable'
  - url: https://community.bloomreach.com/t/headcontribution-issue-on-freemarker-template/614
    quotes:
      - 'keyHint is not valid on hst.headContributions'
  - url: https://docs.content.bloomreach.com/build/component-development/asynchronous-hst-components-and-containers
    quotes:
      - 'Asynchronous components cannot contribute hst:headContributions because they are rendered after the head contributions are written to the HTML.'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/components/core/src/main/resources/org/hippoecm/hst/core/container/simple-io-template.js
    quotes:
      - "atts = ['async', 'charset', 'defer', 'src', 'type'];"
      - 'supportedScripts = [TEXT_JAVASCRIPT, APP_JAVASCRIPT]'
      - 'Only extract executable scripts, i.e "text/javascript"'
  - url: https://unpkg.com/@bloomreach/react-sdk@27.3.1/README.md
    quotes:
      - 'detect the environments using [`page.isPreview()`]'
  - url: https://docs.content.bloomreach.com/build/enterprise-plugins/implement-tracking-cookie-consent
    quotes:
      - 'repository-data/webfiles/src/main/resources/site/freemarker/common/base-layout.ftl'
      - 'Insert the following code just before the closing </head> tag'
  - url: https://docs.content.bloomreach.com/about/for-architects/delivery-framework/hst-page-caching
    quotes:
      - 'Page caching is disabled by default.'
      - 'If a developer sets cookies during rendering, the response will not be cached.'
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
    quotes:
      - 'the property does prevent <script> elements from executing when they are injected'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/client/src/main/java/org/hippoecm/hst/tag/HeadContributionTag.java
    quotes:
      - 'Document doc = docBuilder.parse(new InputSource(reader));'
      - 'throw new JspException(ex);'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/essentials/plugins/skeleton-package/src/main/resources/instructions/freemarker/base-layout.ftl
    quotes:
      - '<#include "../include/imports.ftl">'
      - 'categoryExcludes="htmlBodyEnd, scripts" xhtml=true/>'
      - 'categoryIncludes="htmlBodyEnd, scripts" xhtml=true/>'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/essentials/plugins/skeleton-package/src/main/resources/instructions/freemarker/imports.ftl
    quotes:
      - '<@hst.defineObjects />'
order: 1
---

On a site rendered by HST, one top-level component prints the `<head>` and `<body>`.[^1] A site-wide script goes in its template. In a project made with Bloomreach's starter kit that is `repository-data/webfiles/src/main/resources/site/freemarker/common/base-layout.ftl`.[^9] Put this before `</head>`:

```html
<#if !hstRequest.requestContext.preview>
  <script async src="https://example.com/tag.js"></script>
</#if>
```

`hstRequest` comes from `<@hst.defineObjects/>`.[^2] The starter kit has that line in `include/imports.ftl`, which the base template includes;[^13][^14] add it if yours does not.

The condition matters. The Experience manager shows editors real pages, so without the check their work is counted as visits. `preview` is true there and on any other preview address.[^2]

This is a developer's job, because the template is part of the project. If marketing needs to change tags often, have a tag manager added once.

## Replace the old cmsRequest check

Many older templates, and [Bloomreach's own analytics guide](doc:bloomreach/with/google-analytics), test `cmsRequest`. That method was removed in version 14.6.3.[^3] FreeMarker stops with an error when a template reads something that does not exist,[^4] so an old check can break every page after an upgrade. Search the templates for `cmsRequest` first. The official replacement is `channelManagerPreviewRequest`,[^3] which covers the Experience manager only.

## From a component

A component deeper in the page can hand a script to the base template, which prints it in the head or at the end of the body:

```html
<@hst.headContribution keyHint="example-tag" category="scripts">
  <script async="async" src="https://example.com/tag.js"></script>
</@hst.headContribution>
```

- The content is read as XML and has to be one element. A bare `async`, or an `&` in the address that is not written `&amp;`, makes the tag fail with an error. We read this in the source of version 16.1.1.[^12]
- `keyHint` stops the script from being printed twice when several components ask for it.[^1]
- `category` is a label that the base template uses to choose the place.[^1] The starter kit prints `scripts` just before `</body>` and everything it does not name in the `<head>`.[^13] If your template never prints a category, the script does not appear.

Do not put `keyHint` on the plural `headContributions` tag. That rule comes from an answer on Bloomreach's forum, not from the manual.[^5]

## Not inside an asynchronous component

Components marked `hst:async` are fetched after the page loads. They cannot send anything to the head.[^6] Scripts printed directly in one do run, but HST rebuilds each tag and copies only `async`, `charset`, `defer`, `src` and `type`. We read this in the source of version 16.1.1.[^7] So:

- `data-` settings, `id`, `nonce` and `integrity` are lost. A tag that reads its account from `data-site` loads without it.
- `type="module"` scripts are not rebuilt,[^7] and browsers do not run scripts inserted as plain HTML.[^11]

Load the script from the base template and keep only markup in the component.

## Separate front ends

If a front end reads the Delivery API, the templates above are not used. Add the script to the front end, and leave it out when `page.isPreview()` from Bloomreach's SDK is true.[^8] Page views on route changes are [the usual single-page problem](doc:concepts/tracking/spa-tracking).

## Caching

HST's page cache is off by default.[^10] Once it is on, one visitor's HTML is given to others, so do not print a visitor's ID or consent choice into a script. If your own code sets a cookie while the page renders, that page is not cached at all.[^10]

## Check it

Open the live page and look for `tag.js` in the browser's Network panel. Open the same page in the Experience manager and confirm that it is absent.
