---
title: Common problems
summary: Published changes that do not show, cached data shown to the wrong visitor, ignored parameters, broken previews and A/B tests that no longer work.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/understanding-page-design-and-caching.html
    quotes:
      - 'If a page is uncached on WebCenter Sites but cached on Satellite Server, that page is not automatically flushed from the cache when its content is updated.'
      - 'When assets are updated and published, WebCenter Sites and Satellite Server caches are automatically flushed and updated'
      - 'must be specified in the SiteCatalog as page criteria'
      - 'an error indicating this will be written to the log'
      - 'pagelets that rely on session or context data are rarely cacheable anyway'
      - 'If a pagelet is served from the Satellite Server cache, it is no longer protected by WebCenter Sites ACLs.'
      - 'never cache your containing page'
      - 'http://host:port/servlet/Inventory?username=username&password=passwordword&detail=value'
      - 'This practice is discouraged because it can lead to unpredictable behavior.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/creating-template-cselement-and-siteentry-assets.html
    quotes:
      - 'If the cache expires on WebCenter Sites before it expires on Satellite Server, CacheManager will fail to flush the cache properly and invalid pages may be served from cache.'
      - 'The pagelet is set to be cached forever.'
      - 'Only those variables that are specified as Cache Criteria are used by the caching system to create the cache key for cached pages.'
      - 'c,cid,context,foo,p,rendermode,site,sitepfx,ft_ss'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/using-advanced-page-caching-techniques.html
    quotes:
      - 'http://{hostname}:{port}/{context}/CacheServer?all=true&authusername=fwadmin&authpassword=xceladmin'
      - 'Satellite Server includes a servlet called FlushServer. By submitting a GET request to this servlet, specifying the user name, password and reset parameters, it is possible to flush all of the contents of the Satellite Server cache.'
      - 'CacheManager is only able to flush entries on Satellite Server if a corresponding object is cached on WebCenter Sites.'
      - 'It is not possible to flush individual entries using GET.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/troubleshooting-using-system-tools.html
    quotes:
      - 'expand the Cache Management node, expand the Sites Cache node, and then double-click Page Cache.'
      - 'expand the Cache Management node, expand the Sites Cache node, and then double-click Summary.'
      - 'expand the Cache Management node, expand the Co-Res SS Cache node, and then double-click Page Cache.'
      - 'The Cache Management tool provides caching information only for WebCenter Sites cluster members and their co-resident Satellite Servers.'
      - 'They should be used with caution, especially on a delivery system, as they can impact the performance of your site.'
      - 'Searching the cache for specific pages'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/understanding-publishing.html
    quotes:
      - 'the asset is held back from the publishing session until its dependencies on other assets are resolved'
      - 'the second event attempts to run and then fails, reporting that a publishing session to that destination is underway'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-realtime-publishing.html
    quotes:
      - 'the child page asset will not show up on any navigation the parent may have'
      - 'the child page asset can be published without publishing the parent'
      - 'The History tab shows summary information on prior publishing sessions.'
      - 'To open the Publish Console, log in to the Admin interface and click Publishing on the button bar.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-incache-framework.html
    quotes:
      - 'It is recommended to restart the node which faces the network outage to keep the cache in sync at various nodes.'
      - 'Each node has its own local cache'
      - 'Save and delete operations made in this manner do not invalidate the asset cache.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.3/wcsrn/general-issues-and-workarounds.html
    quotes:
      - 'Setting bs.security=true results in blobs failing to render in Web Mode or Preview.'
      - 'will not include any slot assets in the approval'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/running-b-testing.html
    quotes:
      - "You won’t be able to create experiments as these Management APIs are not available."
      - 'we will use Oracle Maxymiser client-side integration with WebCenter Sites'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/setting-external-security.html
    quotes:
      - 'map the URLs for the following servlets to an error page such as the 404 Not Found page'
      - 'HelloCS CatalogManager TreeManager DebugServer CacheServer Inventory'
order: 1
---

When the public site shows the wrong thing, settle one question first: was the asset never published, or is a cached copy still being served?

## A published change does not show

**Check that it was published.** In the Admin interface, click **Publishing** and look at the **History** tab of the Publish Console.[^6] An approved asset is held back if it depends on another that is not approved.[^5] A page with slots is a common case: according to Oracle's 12.2.1.3 release notes, approving a page from the site tree does not approve the contents of its slots.[^8] A session also fails if another one to the same destination is still running.[^5]

**Then look for the old copy.** Pages are cached twice: in WebCenter Sites, and in Satellite Server in front of it. Publishing normally clears both.[^1] It misses copies in these cases:

| Cause | Fix |
|---|---|
| The piece is cached on Satellite Server but not on WebCenter Sites[^1] | Cache it on both or on neither |
| The cache rule expires sooner on WebCenter Sites than on Satellite Server[^2] | Set **Cache Rules** to **Cached**, which keeps it until its content changes[^2] |
| The code never recorded what it depends on | Add `render:logdep`, as in [Add the script](doc:oracle-webcenter-sites/setup/add-scripts#add-the-script) |
| A tag sets `cachecontrol` itself, which Oracle discourages[^1] | Remove it and use the cache rule |
| Someone changed the database directly, with Sites Explorer for instance[^7] | Save the asset in the normal interface |
| One server in the cluster lost its network connection for a while | Restart that server, as Oracle recommends[^7] |

If only some visitors see the old page, compare the servers behind the load balancer one at a time. Each has its own cache.[^7]

## Clear the cache

Clearing everything on a busy site sends all traffic to the application servers at once. Remove a single page if you can, and otherwise pick a quiet hour.

1. **WebCenter Sites.** In the General Admin tree, open **Admin > System Tools > Cache Management > Sites Cache > Page Cache**, find the page and flush it. **Summary**, in the same place, flushes whole caches.[^4] Oracle asks for caution with both on a delivery system.[^4]
2. **Satellite Server.** The copy on the same machine has its own entry beside the first one: **Cache Management > Co-Res SS Cache > Page Cache**.[^4] The tool does not cover remote Satellite Servers.[^4] For a remote Satellite Server, request its `FlushServer` servlet with the user name, password and `reset` parameters. That clears everything on it; a single entry cannot be removed this way.[^3]

Clear them in this order. If Satellite Server goes first, it can fetch the old page again from behind.

There is also a `CacheServer` address that flushes from a browser,[^3] and an `Inventory` address that lists what a Satellite Server holds.[^1] Both take a password in the URL, which ends up in server logs. Oracle tells you to block both on the public web server,[^10] so use them from inside the network.

## A visitor sees someone else's details

A name, basket or price was printed into a cached piece, and the next visitor received the same copy. Set that piece to **Uncached**, or load the data with JavaScript after the page arrives. Oracle says that code relying on the session can rarely be cached.[^1]

Protected content can leak in the same way. Once a piece is served from Satellite Server, WebCenter Sites no longer checks permissions for it. Oracle's rule is never to cache the outer page and to check access there.[^1]

## A page ignores a parameter

The page shows the same content whatever the URL says, or a nested piece stays empty. Only parameters listed under **Cache Criteria** on the template count when a cached copy is chosen.[^2] For a nested piece, every parameter you pass must be on the list, or an error goes to the log.[^1]

Add the name to the existing list, for example `c,cid,context,foo,p,rendermode,site,sitepfx,ft_ss`, and do not remove the ones already there.[^2] Leave out campaign parameters such as `utm_source`: each new value would create another copy of the page.

## A new page is missing from the menu

A child page can be published without its parent. The menu that belongs to the parent then stays as it was in the cache.[^6] Approve and publish the parent page too.

## Images are missing in preview only

Check whether `bs.security` is set to `true`. Oracle lists this as a known fault in 12.2.1.3: images do not appear in Web Mode or preview.[^8] The setting also [turns off image caching](doc:oracle-webcenter-sites/troubleshoot/slow-loading#images).

## A/B tests cannot be created

The built-in A/B testing used Google Analytics to create experiments, and the Google interface it needed is gone. Oracle's 14.1.2 documentation says so and points to Oracle Maxymiser, which runs in the browser instead.[^9] Remove old test code from the templates when you change tools.
