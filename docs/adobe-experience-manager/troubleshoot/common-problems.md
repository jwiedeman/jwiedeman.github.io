---
title: Common problems
summary: "Fixes for faults particular to AEM: styles missing on the live site, PDFs that download, images blocked by the Dispatcher, vanishing links and 429 errors."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/full-stack/clientlibs
    quotes:
      - 'the servlet allows for the content to be read via /etc.clientlibs/ if the allowProxy property is set to true'
      - 'cannot be referenced on a publish instance'
      - 'component generates a page of information about all client library folders on the system'
      - 'From the dumplibs.html page, click the link in the Click here for output testing text.'
      - 'append the debugClientLibs=true parameter to the URL of your web page'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/sites/authoring/page-editor/templates
    quotes:
      - 'Publication of the changed template is still needed for visitors to see the changes.'
      - 'These only apply to pages created after the changes to the template.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/caching
    quotes:
      - 'publishing or unpublishing pages clears the content from the Dispatcher cache'
      - 'The Adobe CDN is not flushed when Dispatcher is invalidated.'
      - 'After publishing content such as experience fragments or content fragments, invalidating published and cached content that references those elements.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/disp-overview
    quotes:
      - 'For the publish tier, the default for serving blobs is as an attachment.'
      - 'Header set Content-Disposition inline'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/web-optimized-image-delivery
    quotes:
      - 'dispatcher rules may block the web-optimized image delivery service. URLs of image delivery service start with /adobe'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/security/cug
    quotes:
      - 'the linkchecker will remove such links'
      - 'it is advisable to create non-protected redirect pages that point to pages within the CUG area'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/development-guidelines
    quotes:
      - 'When the rate of incoming requests to AEM exceeds healthy levels, AEM responds to new requests with HTTP error code 429.'
      - 'Before mid-August 2023, AEM responded to the same condition with HTTP error code 503.'
      - 'Customers can access CRXDE lite on the author tier''s development environment, but not stage or production.'
      - 'the Sling Logging OSGi configuration should be modified, followed by a full redeployment'
      - 'The default log level is INFO, that is, DEBUG messages are not logged.'
      - 'developers can download logs through Cloud Manager or use a command line tool to tail the logs'
  - url: https://experienceleague.adobe.com/en/docs/experience-cloud-kcs/kbarticles/ka-43070
    quotes:
      - 'requests containing these parameters can bypass the cache and reach the origin server'
order: 1
---

Tracking faults, slow pages and layout shift have their own pages: [events not firing](doc:adobe-experience-manager/troubleshoot/events-not-firing), [slow loading](doc:adobe-experience-manager/troubleshoot/slow-loading) and [layout shift](doc:adobe-experience-manager/troubleshoot/layout-shift). For login trouble, see [how access works](doc:adobe-experience-manager/admin/access-overview).

## Styles or scripts work on author but not on the live site

The client library is not open to visitors. Set `allowProxy` to `true` on its folder, and check that the page loads it from `/etc.clientlibs/`, not from `/apps/`. Fonts and pictures that the CSS uses must be in a subfolder called `resources`, or the publish servers will not serve them.[^1]

To see which libraries AEM knows about, open `/libs/granite/ui/content/dumplibs.html` on the author server. A link there leads to a test page, `dumplibs.test.html`, which shows the tags AEM writes for a category. Adobe's guide mixes up the two addresses. To see which files a page's libraries are made of, add `?debugClientLibs=true` to its address.[^1]

## A published change does not show

| What you changed | Why visitors still see the old version |
|---|---|
| A page | Publishing clears the Dispatcher's copy but not the CDN's.[^3] Wait for it to expire |
| An experience fragment or content fragment | Pages that use it may still be cached with the old version. Adobe lists this as a case for clearing them explicitly.[^3] Republishing those pages does it by hand |
| A template's structure | The template has to be published as well[^2] |
| A template's initial content | Only pages created afterwards get it. Existing pages keep what they had[^2] |

## PDFs download instead of opening

On the Cloud Service, publish servers send files as attachments by default. Change it in the Dispatcher's virtual host configuration:[^4]

```
<LocationMatch "^\/content\/dam.*\.(pdf).*">
  Header unset Content-Disposition
  Header set Content-Disposition inline
</LocationMatch>
```

Keep the rule to PDFs. Opening uploaded HTML or SVG files in the browser lets any script inside them run on your domain.

## Images break after you enable web-optimized images

The new image addresses start with `/adobe`, and the Dispatcher's filter rules may block them. Look for rejected requests in the Dispatcher log and allow that path.[^5]

## Links to a members-only page disappear

AEM checks links as it builds a page and removes those that an anonymous visitor cannot open. That includes pages in a Closed User Group. Adobe's documentation for 6.5 suggests linking to an open page that redirects to the protected one.[^6]

## Visitors get error 429

On the Cloud Service, AEM answers with 429 when requests arrive faster than it can handle them. Before mid-August 2023 the code was 503,[^7] so old monitoring rules may look for the wrong number. One cause that Adobe describes is a burst of requests with [parameters that skip the cache](doc:adobe-experience-manager/troubleshoot/slow-loading#campaign-links-skip-the-cache).[^8] Check that before you look for an attack.

## You cannot debug on production

On the Cloud Service, CRXDE Lite, the tool for browsing the repository, works on development environments but not on stage or production. Logs are available through Cloud Manager. They leave out debug messages, and turning those on takes a configuration change and a full deployment.[^7] Reproduce the fault on a development environment first.
