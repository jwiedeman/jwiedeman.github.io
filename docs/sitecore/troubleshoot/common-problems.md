---
title: Common problems
summary: "Sitecore faults that are not about speed or tracking: edits that do not appear, stale lists, wrong personalization, broken resized images, failed builds and tools missing after an upgrade."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/105/sitecore-experience-manager/configure-html-caching.html
    quotes:
      - 'Sitecore clears the cache for the rendering every time you publish. This is the case for all sites you configure with the value of the cacheHtml property set to true.'
      - 'If you do not want Sitecore to clear the cache for a site when you publish, you can add the preventHtmlCacheClear attribute'
      - 'Sitecore does not clear the output cache on publishing.'
      - 'Sitecore only clears the output cache for this rendering when the associated content changes.'
      - 'If you do not specify anything, the data source item is used.'
      - 'Combining personalization and HTML caching is not supported in Sitecore XP 9.2 and later.'
      - 'None of the caching options described in this topic make HTML caching compatible with personalization rules.'
      - 'you can disable caching at the page level for the affected pages'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/index-dependent-html-caching.html
    quotes:
      - 'a race condition between HTML cache clearing and index update operations can occur'
      - 'You can solve this issue by selecting Cacheable and Clear on Index Update'
  - url: https://doc.sitecore.com/xp/en/developers/105/platform-administration-and-architecture/protect-media-requests.html
    quotes:
      - 'Media requests are not protected by default.'
      - 'Specifies the shared secret to use as a salt when generating hash values.'
      - 'restricts media URLs that contain dynamic image-scaling parameters so that only server-generated requests are processed'
      - 'you must use the same value for the Media.RequestProtection.SharedSecret setting on every server'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/limitations-and-restrictions-of-experience-edge.html
    quotes:
      - 'publishes a static snapshot of the Layout Service output for an item at the time of publishing'
      - 'If you change a rendering configuration or Layout Service extension that affects the output of the Layout Service, you must republish the affected items.'
      - 'A change to a clone source or standard value requires republishing dependent items.'
      - 'The Delivery GraphQL API rate limit is 80 requests per second.'
      - 'If you exceed the limit, Experience Edge returns a 429 response.'
      - 'only one of these items will be available on Experience Edge after publishing'
      - 'Wildcard items are supported by the Preview endpoint but are not supported by Experience Edge delivery endpoint.'
      - 'Maximum size of a media item 50 MB'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/publishing-to-experience-edge/publishing-failures-and-diagnostics.html
    quotes:
      - 'This affects content published in either snapshot or Edge runtime publishing.'
      - "However, because the page's revision id has not changed, it will be skipped by smart publish."
      - 'you need to mark items with the _PublishingGroupingTemplate'
      - 'A reported failure does not necessarily mean that a content item failed to publish.'
  - url: https://doc.sitecore.com/sai/en/developers/content-sdk/20/the-sitecore-configuration-file.html
    quotes:
      - 'The maximum number of retries attempted by the GraphQL client if the first one fails.'
      - 'default: DefaultRetryStrategy, which uses an exponential back-off factor of 2 for response codes 429'
  - url: https://doc.sitecore.com/xp/en/developers/105/what%27s-new/deprecated-features-in-xp-10-5.html
    quotes:
      - 'The Sitecore Package Installer and Package Designer are disabled by default in Sitecore Experience Platform 10.5.'
      - 'must explicitly enable it through configuration'
  - url: https://doc.sitecore.com/xp/en/developers/105/what%27s-new/what-s-new-in-sitecore-experience-platform-10-5.md
    quotes:
      - 'The built-in GraphQL Playground has been removed.'
      - 'Developers can use third-party tools such as Postman, Insomnia, or GraphiQL'
  - url: https://doc.sitecore.com/xp/en/developers/104/what%27s-new/deprecated-features-in-xp-10-4.md
    quotes:
      - 'The AddThis rendering is no longer supported.'
  - url: https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge/publishing-to-experience-edge/index.html
    quotes:
      - 'SitecoreAI customers can opt to use Edge runtime publishing.'
      - 'The layout is assembled at delivery time (runtime) instead of publishing time'
      - 'when a datasource item is published it won''t trigger publishing of items that depend on it'
order: 1
---

Pages that are slow, jump about or lose tracking have their own answers: [slow loading](doc:sitecore/troubleshoot/slow-loading), [layout shift](doc:sitecore/troubleshoot/layout-shift) and [events not firing](doc:sitecore/troubleshoot/events-not-firing). For a missing button or item, see [how access works](doc:sitecore/admin/access-overview).

## Published edits do not appear on XM or XP

Sitecore stores the HTML of individual components and normally clears that store at every publish.[^1] If the item is published but the page still shows the old text, look for one of the settings that change this:[^1]

- `preventHtmlCacheClear="true"` on the site's definition
- **Cache Cleaning Behavior** set to **Do Not Clear** on the rendering
- **Cache Cleaning Behavior** set to **Clear On Content Update** on a rendering that shows content from items other than its data source. Unless **Content Dependencies** covers them, a change to them does not clear it

## Lists and search results stay out of date

**Symptom:** a new article is live at its own address but missing from the news list until someone publishes again.

The list is built from the search index. If Sitecore clears the stored HTML before the index has caught up, the old list is stored again. Tick **Clear on Index Update** next to **Cacheable** on that rendering.[^2]

## Visitors get the wrong personalized content

A component that has personalization rules must not be cached. Sitecore would store one visitor's version and send it to the rest, and no **Vary by** option prevents that. The combination has been unsupported since 9.2.[^1] Clear **Cacheable** for that component. If only some pages personalize it, clear it on those pages and keep caching elsewhere.[^1]

## Resized images fail on some requests

Self-hosted Sitecore has a media request protection feature. Sitecore's Installation Framework and Azure Toolkit leave it off by default.[^3] Where it is on, only resized image addresses that the server generated itself are processed.[^3] That has two consequences:

- An address with `?w=400` typed by hand or built in JavaScript carries no hash from the server, so the resize is not done. Generate the address on the server.
- With several servers, `Media.RequestProtection.SharedSecret` must be the same on each.[^3] If it differs, an image works or fails depending on which server answers.

## Published edits do not appear on SitecoreAI

Publishing sends a snapshot of each page to Experience Edge, the service your front end reads.[^4] A page is therefore as old as its own last publish, and some changes elsewhere do not reach it. If your project has opted for Edge runtime publishing, the page is assembled when it is requested instead,[^10] but the second case below still applies.[^5]

- **Rendering settings, clone sources and standard values.** Republish the pages that depend on them.[^4]
- **An item deep in a list.** Smart publish sends the changed item but skips the page, because the page itself has not changed. Publish the page too, or have your developers add `_PublishingGroupingTemplate` to such items, which marks everything above them as changed.[^5]

Two kinds of page never arrive. If two items under one parent differ only by a space or a dash, such as "Test Item" and "Test-Item", only one is published. Wildcard items work in preview and not on the live site.[^4]

A publishing job that reports failures may still have delivered your page.[^5] Look at the page before you publish again. If Experience Edge has the new content and the site does not, the front end or its CDN is holding an old copy.

## Front-end builds fail with error 429

Experience Edge accepts 80 requests per second and answers 429 above that.[^4] Large sites reach it while generating every page at build time. The Content SDK already retries 429 with growing pauses, and `retries.count` in `sitecore.config.ts` sets how often.[^6] If builds still fail, generate fewer pages in advance.

A media file over 50 MB cannot go through Experience Edge.[^4] Host large videos elsewhere.

## A tool is missing after an upgrade

| Missing | Since | What to do |
|---|---|---|
| Package Installer and Package Designer | 10.5 | Off by default. Turn them on in configuration, and off again when done[^7] |
| GraphQL Playground | 10.5 | Removed. Use Postman, Insomnia or GraphiQL[^8] |
| AddThis sharing component in SXA | 10.4 | No longer supported. Remove it from pages[^9] |
