---
title: Slow loading (LCP)
summary: "Usual AEM causes: a hero image that loads lazily by default, no image widths in the template policy, and campaign links that skip the cache."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/image/v3/image/README.md
    quotes:
      - 'Native lazy loading enabled by default'
      - 'if true the lazy loading of the image is disabled regardless of the lazy loading setting in the design policy'
      - 'If there are alternative widths (./allowedRenditionWidths) defined in the Component Policy Configuration, the srcset attribute will be constructed'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/image/v3/image/_cq_dialog/.content.xml
    quotes:
      - 'text="Disable lazy loading"'
      - 'granite:hide="${cqDesign.disableLazyLoading}"'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/teaser
    quotes:
      - 'The Teaser Component delegates image rendering to the Image Component.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/web-optimized-image-delivery
    quotes:
      - 'WebP can reduce the download size of an image by about 25% on average'
      - 'simply activate the option Enable Web Optimized Images within the design dialog of the Image Component'
      - 'Web-optimized image delivery is only available in AEM as a Cloud Service.'
      - 'won''t work for images uploaded directly to the page'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/adaptive-image-servlet
    quotes:
      - 'It''s recommended that DAM renditions and Image component allowed widths are defined in sync'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/content-delivery/caching
    quotes:
      - 'The cache key for CDN resources contains the full request url, including query parameters, so every different query parameter will produce a different cache entry.'
      - 'For environments created in October 2023 or later, to better cache requests, the CDN will remove common marketing related query parameters'
      - '^(utm_.*|gclid|gdftrk|_ga|mc_.*|trk_.*|dm_i|_ke|sc_.*|fbclid|msclkid|ttclid)$'
      - 'responses that are setting cookies, i.e. have a Set-Cookie response header are not cached by the CDN'
      - 'adding a 30-minute stale-while-revalidate to all cache control headers is a good starting point'
      - 'by default, cached by the browser for five minutes'
      - 'Ignore all parameters and selectively allow parameters that are used.'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-dispatcher/using/configuring/dispatcher-configuration
    quotes:
      - 'When a request URL contains one or more parameters that are not ignored, the page is not cached.'
      - 'With the default /invalidate property, every activation effectively invalidates all .html files'
      - 'Only resources along the path to the invalidated file are affected.'
      - 'The recommended value is 2 seconds.'
  - url: https://github.com/adobe/aem-core-wcm-components/blob/main/content/src/content/jcr_root/apps/core/wcm/components/page/v3/page/_cq_design_dialog/.content.xml
    quotes:
      - 'text="Load JavaScript Libraries asynchronously"'
  - url: https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/wcm-components/page
    quotes:
      - 'JavaScript is added at the body end and the CSS is added to the page head.'
  - url: https://www.aem.live/developer/keeping-it-100
    quotes:
      - 'keep the aggregate payload before the LCP is displayed below 100kb'
      - 'Loading from or connecting to a second origin before the LCP occurred is strongly discouraged'
      - 'Early hints, h2-push and pre-connect consume that bandwidth'
      - 'It would be counterproductive to preload the fonts'
      - 'the first section can be displayed and the fonts can start loading asynchronously'
      - 'The AEM GitHub bot will automatically fail your PR if the score is below 100'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. This page covers what AEM adds. The first sections are for AEM Sites with Core Components. [Edge Delivery sites](#edge-delivery-services) have a different set of rules.

## The hero image loads late on purpose

Version 3 of the Image component loads every image lazily by default.[^1] That is right for pictures further down and wrong for the big one at the top, because the browser waits to fetch it.

Turn it off for that one image: open the component's dialog and select **Disable lazy loading**.[^2] This works whatever the template policy says.[^1] The same option in the policy turns it off for every image on the template, which makes long pages slower, and hides the box in the dialog.[^2]

The Teaser component is often used as the hero, and it hands its picture to the Image component,[^3] so the same default applies. If its dialog does not offer the option, ask a developer for a hero version of the component with lazy loading off in its policy.

## Phones download the desktop image

The Image component offers the browser several sizes only if someone has listed **Widths** in its policy on the template. With no list there is no `srcset`.[^1] Open the page source and look for that attribute on the hero image.

Match the widths to the sizes that AEM's asset library already generates, so that the server has less resizing to do.[^5]

On the Cloud Service, also select **Enable Web Optimized Images** in the same policy. It sends WebP, which Adobe says is about 25% smaller on average. It does not work for an image uploaded straight onto the page, only for one that comes from the asset library, and it does not exist on 6.5.[^4]

## Campaign links skip the cache

The Dispatcher does not cache a page if the address has a parameter it has not been told to ignore.[^7] The CDN stores a separate copy for every different address.[^6] So the visitors you pay for can get the slowest version of the page.

Cloud Service environments created in October 2023 or later drop the common marketing parameters at the CDN: `utm_*`, `gclid`, `fbclid`, `msclkid`, `ttclid` and some others.[^6] Older environments, self-hosted sites and any parameter not on that list need work. Adobe prefers that the Dispatcher ignores everything except the parameters your pages really use:[^6]

```
/ignoreUrlParams {
  /0001 { /glob "*" /type "allow" }
  /0002 { /glob "page" /type "deny" }
}
```

`allow` here means "ignore this parameter". Before you copy it, list every parameter that changes the page, such as search terms and page numbers, and deny each one. Miss one and all visitors get the same result page.

## Pages are often missing from the cache

Compare the first and second load of the same address. If the second is much faster, the page itself is fine and the cache is the problem.

- **Publishing one page can expire the whole site.** By default, each publish makes the Dispatcher treat every HTML file as out of date. Set `/statfileslevel` so that only the branch you published is affected. If authors publish in bulk, `/gracePeriod` softens the effect. Adobe recommends 2 seconds.[^7]
- **HTML expires after five minutes** by default on the Cloud Service. Adding `stale-while-revalidate` lets the CDN serve the old copy while it fetches a new one. Adobe suggests starting with 30 minutes.[^6]
- **A page that sets a cookie is never stored by the CDN.**[^6] Set cookies from JavaScript or from a separate request.

## Site CSS and JavaScript

Libraries named in the page policy put their CSS in the head and their JavaScript at the end of the body.[^9] Scripts listed for the page head hold up the page unless you select **Load JavaScript Libraries asynchronously** in the same policy.[^8] Test before you publish that change, since scripts that depend on each other can break.

## Edge Delivery Services

A new project starts out fast, and what teams add makes it slow. Adobe's rules differ from common advice:[^10]

- Keep everything needed for the main image or text under 100 KB in total.
- Load nothing from a second domain before that point.
- Remove preconnects, early hints and font preloads. They compete with the main image for bandwidth.
- Load fonts only after the first section is shown.

Adobe's GitHub bot tests each pull request and fails it if the mobile Lighthouse score drops below 100, with a little tolerance.[^10] Do not switch it off, because finding the change that caused a slow page is much harder later. Tags belong in [the consented file](doc:adobe-experience-manager/setup/add-scripts#edge-delivery-services).
