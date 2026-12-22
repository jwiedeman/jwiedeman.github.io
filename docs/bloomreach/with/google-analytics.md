---
title: Google Analytics on Bloomreach
summary: The built-in Google Analytics module was made for Universal Analytics and is gone from version 16. What to use instead, and what to remove before an upgrade.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/v15-v16/adjust-for-removed-deprecations
    quotes:
      - 'The GoogleAnalytics module, deprecated since brXM 15.3, has been removed in brXM 16.'
      - 'Remove the dependency on org.onehippo.cms7:hippo-cms-google-analytics-frontend from your CMS pom.xml if present.'
      - 'Remove the dependency on org.onehippo.cms7.hst.client-modules:hst-google-analytics-hst from your site pom.xml if present.'
      - 'Remove the dependency on org.onehippo.cms7.hst.client-modules:hst-google-analytics-repository from your CMS pom.xml if present.'
      - 'In Freemarker templates (FTL), remove <@ga.accountId/>, <@ga.trackDocument/>'
      - 'In JSP files, remove <ga:accountId/>, <ga:trackDocument/>'
      - 'Remove any references to google-analytics.js if they point to the removed artifact.'
      - 'Remove any YAML configuration that adds properties to /hippo:configuration/hippo:modules/googleAnalyticsConfiguration.'
      - 'Buzz > Visitors Last Month'
      - 'Totals > Visitors Last Two Weeks'
      - 'this CND file remains in existing repositories and is visible in the console app, but does not affect functionality'
  - url: https://docs.content.bloomreach.com/build/web-application/add-google-analytics-tracking-to-your-site-and-the-cms
    quotes:
      - 'It appears as a string starting with UA- followed by numbers.'
      - 'CMS plugin that displays a graph of document views over a configurable period in the document editor.'
      - 'To track document views (rather than page views), use the <ga:trackDocument /> tag'
      - 'You can track multiple documents on a single page if needed.'
      - '<#if !hstRequest.requestContext.cmsRequest>'
      - 'plugin.class: org.onehippo.cms7.ga.editor.DocumentHitsPlugin'
      - 'The P12 key file for API authentication'
      - 'In cms-dependencies/pom.xml:'
      - 'In site/components/pom.xml:'
  - url: https://docs.content.bloomreach.com/about/upgrade-guides/upgrade-to-brxm-17/adjust-for-removed-deprecations
    quotes:
      - 'Google Universal Analytics is decommissioned, migrate to GA4'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/site-toolkit/api/src/main/java/org/hippoecm/hst/content/beans/standard/HippoDocumentBean.java
    quotes:
      - 'String getCanonicalHandleUUID();'
      - 'the uuid of the canonical handle or <code>null</code>'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-15.7.0/site-toolkit/client-modules/google-analytics/hst/src/main/java/org/onehippo/cms7/hst/ga/tags/GoogleAnalyticsTrackDocumentTag.java
    quotes:
      - 'String documentPath = hippoDocumentBean.getCanonicalHandlePath();'
---

Bloomreach has no built-in support for GA4. Its Google Analytics module asks for an ID that starts with `UA-`,[^2] which belongs to Universal Analytics, a product that is [shut down](doc:universal-analytics/history/shutdown).[^3] The module was removed in version 16,[^1] although Bloomreach's guide to it is still online.

Add the GA4 tag, or a Google Tag Manager container, to the base template as described in [Add scripts and tags](doc:bloomreach/setup/add-scripts). Do not copy the preview check from the old guide. It uses `cmsRequest`,[^2] which [newer versions no longer have](doc:bloomreach/setup/add-scripts#replace-the-old-cmsrequest-check).

## Remove the module before you upgrade to 16

| Where | What to remove[^1] |
|---|---|
| Site templates | `<@ga.accountId/>`, `<@ga.trackDocument/>`, the `<#assign ga=…>` line and links to `google-analytics.js` |
| Site `pom.xml` | `hst-google-analytics-hst` |
| CMS `pom.xml` | `hippo-cms-google-analytics-frontend` and `hst-google-analytics-repository` |
| Project YAML | Anything under `/hippo:configuration/hippo:modules/googleAnalyticsConfiguration` |

The guide put these packages in `cms-dependencies/pom.xml` and `site/components/pom.xml`,[^2] so look there too. JSP templates have the same tags, written `<ga:accountId/>` and `<ga:trackDocument/>`.[^1]

Clean the templates first, since they depend on the site package. Also look in your document types for a "Document Hits" field that uses `org.onehippo.cms7.ga.editor.DocumentHitsPlugin`.[^2] That class is gone as well.[^1]

A leftover definition file, `hippogoogleanalytics.cnd`, stays visible in the Console after the upgrade and does no harm.[^1] The module also used a Google service account with a P12 key.[^2] Revoke that key once nothing else needs it.

## What you lose

- The graph of views inside the document editor,[^2] and two reports in the CMS: "Visitors Last Month" and "Visitors Last Two Weeks".[^1]
- Counts per document. `trackDocument` counted a document, not a page, and could count several on one page.[^2] It recorded the document's path in the repository,[^5] so an article shown at two addresses had one total.

You can rebuild the second in GA4. Print the document's ID in its detail template. The ID belongs to the document rather than the URL. It can be missing, so the example allows for that:[^4]

```html
<#if document?? && document.canonicalHandleUUID??>
  <script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({event: 'document_view', document_id: '${document.canonicalHandleUUID}'});
  </script>
</#if>
```

This version is for Tag Manager, and assumes that your component passes the content to the template as `document`. We have not run it on a live site. Send `document_id` as an event parameter and [register it as a custom dimension](doc:google-analytics/setup/custom-dimensions), or it will not show in reports.
