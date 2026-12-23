---
title: Common problems
summary: Published changes that stay invisible, scripts that vanish on the live site only, tags that do not print, and REST calls that fail on the author instance.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/Administration/Troubleshooting/Cache-debugging/
    quotes:
      - 'Stale content after a publish or a configuration change can come from any of three independent caching layers.'
      - 'Magnolia has no visibility into content cached there.'
      - 'rule it out with a hard reload or a private browsing window'
      - 'compare response headers such as Age and X-Cache'
      - 'info.magnolia.module.cache.filter.CacheFilter'
      - 'The former is a transient adjustment (resets on restart)'
      - 'useCache: Retrieves the cached item from the cache and streams it to the client.'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/cache-modules/cache-core/
    quotes:
      - 'This policy flushes the whole cache when a publication or an unpublication finishes on the public instance.'
      - 'In a JCR-clustered setup, only the node that receives the publication event flushes its cache.'
      - 'A content change made directly on a public instance doesn’t flush the cache'
      - 'flush the cache yourself with the Cache Tools app or the flushAll command'
      - 'flushes the whole cache named in cacheName, by default defaultPageCache, when a file in the light modules folder is added, changed, or deleted'
      - '.*/(templates|webresources|i18n)/.*'
      - 'On an author instance, the onAuthor voter bypasses the cache for every request'
  - url: https://docs.magnolia-cms.com/product-docs/administration/instances/receivers/
    quotes:
      - 'You can configure many receivers but only the first receiver will receive published content.'
      - 'magnolia-activation.log contains a success entry'
      - 'Status indicator changes to green on the author instance.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/renderers/
    quotes:
      - 'On author, FreeMarker exceptions show the stack trace in a yellow block with red text, and on public errors are hidden and logged.'
  - url: https://freemarker.apache.org/docs/ref_directive_noparse.html
    quotes:
      - 'FreeMarker will not search FTL tags and interpolations and other special character sequences in the body of this directive'
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/marketing-tags-app/
    quotes:
      - 'To function correctly, your page templates should contain these areas.'
      - 'Publish the tags from the author instance to the public instance.'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/Privacy-module/GDPR-and-cookies/
    quotes:
      - 'Cookies are set when the regular expression matches the value stored in the cookieConsent_status cookie.'
  - url: https://docs.magnolia-cms.com/rest/api/delivery-endpoint/
    quotes:
      - 'From REST module 4.0.11, rest-anonymous has no access to this path on author instances.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/default-permissions/
    quotes:
      - 'To read author content, send the requests with the credentials of a user who has the rest-editor role and read access to the workspace of the endpoint.'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/REST-module/REST-security/
    quotes:
      - 'Magnolia answers 401 Unauthorized when the request is anonymous, or 403 Forbidden when the user is authenticated'
      - 'The response has an empty body and doesn’t redirect to the login page.'
      - 'gets the HTML login form with the 401 response instead of an empty body'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/Cache-modules/Extending-cache-core/
    quotes:
      - 'The tag isn’t a response header, so it doesn’t stop the server cache from storing the page.'
      - 'The server cache reads these headers to decide how long it keeps the response:'
      - 'Cache-Control: no-store on its own doesn’t prevent caching.'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/Cache-modules/Cache-Tools-app/
    quotes:
      - 'Flush all caches: Flushes all cached elements.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/light-development-in-magnolia/
    quotes:
      - 'A light module is simply a directory on the file system'
order: 1
---

Before anything else, open the same page on the author and the public instance. The two differ in caching, error display and permissions, so which one is wrong narrows the cause.

## Published, but the live page is old

Rule out your browser's own cache first with a private window.[^1] Magnolia flushes its whole page cache when a publication finishes on a public instance,[^2] so a stale page after a successful publish usually has one of these causes.

| Cause | How to tell | Fix |
|---|---|---|
| Nothing arrived | No success entry in `magnolia-activation.log` on author[^3] | Publish again, check the receiver |
| Community Edition with two public servers | Only the first receiver ever changes[^3] | DX Core, or one public server |
| A CDN or proxy still has the page | `Age` and `X-Cache` headers; a direct request to Magnolia is right[^1] | Purge it there. Magnolia cannot see that cache[^1] |
| Clustered public instances | Only the node that got the publication flushed its cache[^2] | Flush the others, or change the flush policy |
| Content changed directly on public | An import, script or custom code wrote it, which does not flush[^2] | Flush by hand |

To flush by hand, open the **Cache Tools** app on the public instance and use **Flush all caches**.[^12]

Template files are separate from published content. A change under `templates`, `webresources` or `i18n` in the light modules folder flushes the cache by itself.[^2] But a light module is a directory on a server's disk,[^13] not content. If the new files were never deployed to the public server, no amount of publishing helps.

To see what the cache decides, open **Log Tools** on the public instance and add the logger `info.magnolia.module.cache.filter.CacheFilter` at DEBUG. Each request then logs `store`, `useCache` or `bypass`. The setting is lost on restart.[^1]

## A script is missing on the live site only

A FreeMarker error is probably removing it. On the author instance an error shows as a yellow block with the stack trace. On public it is hidden and only logged,[^4] so the page looks fine apart from the missing part. Read the public server's log, or open the page on author and look for the yellow block. If the code sits inside `[#if cmsfn.publicInstance]`, author never runs it, and the log is your only evidence.

One cause is JavaScript that contains `${...}`, as template literals do. FreeMarker takes it for its own syntax. Wrap the script in `[#noparse]`, which turns that off,[^5] or move it to a `.js` file. Values you want FreeMarker to fill in must stay outside the wrapper.

## A marketing tag does not print

This applies to the DX Core Marketing Tags app. Check in this order:

1. The tag itself is published, not only the page.[^6]
2. The page template contains the script areas.[^6] See [the areas a template needs](doc:magnolia/setup/add-scripts#dx-core-marketing-tags-app).
3. If the tag is linked to a cookie, the visitor's consent value matches that cookie's expression.[^7] See [how consent is matched](doc:magnolia/setup/add-scripts#tie-a-tag-to-consent).

## REST delivery fails on author

From REST module 4.0.11, anonymous requests to `/.rest/delivery` work only on public instances.[^8] A front end or preview that reads from author without logging in stops working after that update. Send the credentials of a user with the `rest-editor` role and read access to the workspace.[^9]

The status code tells you which side is wrong: 401 means the request was anonymous, 403 that the user lacks permission. Both have an empty body, except that 6.4.0 and 6.4.1 send the HTML login form with the 401.[^10]

## "No Cache" does not stop caching

The page property in Magnolia's templating kit adds a `<meta>` tag, which the server cache ignores. Set a response header in the template instead. Use `no-cache` or `private`: `no-store` alone does not keep a page out of the server cache.[^11]

```html
${ctx.response.setHeader("Cache-Control", "no-cache")}
```

The author instance never uses the server cache,[^2] so test this on public.
