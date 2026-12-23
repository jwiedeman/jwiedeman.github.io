---
title: Slow loading (LCP)
summary: Find the page pieces that are not cached, reduce how many there are, and turn on the image filter that WebCenter Sites leaves for you to set up.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/using-advanced-page-caching-techniques.html
    quotes:
      - 'should have a maximum of six to ten cached primary pagelets served by Remote Satellite Server'
      - 'then just one roundtrip for the entire product list pagelet is required'
      - 'ten roundtrips between the WebCenter Sites servlet and Remote Satellite Server would be required to render this list'
      - 'there is no advantage in caching them separately'
      - 'When the cid is passed to every cached pagelet, the cache is not shared between webpages.'
      - 'change the leftnav so that it always takes a Page cid, and not just any cid'
      - 'BlobServer caching is disabled if security is enabled, or if bs.security=true.'
      - 'Co-Resident SatelliteServer is likely to give better response times than Remote Satellite Server when there are more uncached pagelets on a page.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.4/wcseb/JSP/render-calltemplate.html
    quotes:
      - 'The default value is pagelet.'
      - 'Satellite Server does not see embedded pagelets as separate from their caller'
      - 'This causes the pagelet to be independently rendered (and possibly cached) by Sites'
      - 'Setting this attribute value to element will result in the template being called as an element.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/prop-ref/cache-properties.html
    quotes:
      - 'Comma separated list of valid headers which are allowed by BlobServer.'
      - 'pages will still be cached in memory'
      - 'do not leave this value set to true on a live system'
      - 'When this property is set to true, the Satellite Server cache is flushed completely (when a single asset is updated).'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-incache-framework.html
    quotes:
      - 'If crawling is not implemented, pages are regenerated only when they are requested.'
      - 'crawling is used to regenerate pages during RealTime publishing sessions'
      - 'Use the Property Management tool to update regen.servers to point to'
      - 'The list of URLs and the crawl depth must be specified in the FW_RegenCriteria table'
      - "Add serveStale=true to the remote Satellite Server's wcs_properties.json file"
      - 'If a browser requests the pagelet after 30 minutes, remote Satellite Server uses its normal process for regenerating pagelets'
      - 'the browser is served the invalidated pagelet from remote Satellite Server'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/configuring-webcenter-sites-support-mobile-websites.html
    quotes:
      - 'The image optimization feature of WebCenter Sites is available for flex asset families.'
      - 'From the Filter dropdown list, choose ImageOptimizationFilter'
      - 'So, to apply this filter on existing images, they must be edited and saved.'
      - "(<render:getbloburl c=... cid=.. optimize='true' />)"
      - 'This must be in percentage. For example, 40% of the full-size image.'
      - 'the formats are: jpg,png,bmp,gif'
      - 'Include the filter you created in step 1 in the image definition for your site'
      - 'enter a name in format <blob_attribute_name>_<Suffix>'
      - 'Under the Mobility tab, double-click Image Properties node.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.3/wcsrn/general-issues-and-workarounds.html
    quotes:
      - 'The default Image Optimization filter does not optimize GIF images.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/introduction-developing-webcenter-sites.html
    quotes:
      - 'Blobs are not processed in any way. They are served as is, as they are stored.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/12.2.1.4/wcseb/JSP/render-satelliteblob.html
    quotes:
      - 'You can use the blobheadername and blobheadervalue parameters to specify http headers in the BlobServer response.'
      - 'blobheadername1="Cache-Control"'
      - 'Name/value modifiers for the HTML tag.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/coding-elements-templates-and-cselements.html
    quotes:
      - 'updated in the page caches after each Mirror to Server publishing session, whether it needs it or not'
      - 'This tag logs a compositional dependency of unknown for the rendered page.'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric and how to split a slow load into parts. On WebCenter Sites, look at two of those parts first: the time until the HTML arrives, which depends on the cache, and the size of the main image, which the system does not reduce by itself.

## The HTML is slow

Load the same page twice while signed out. If the second load is much faster, the page is cached and the problem is how often the copy is thrown away. If both are slow, some piece of the page is not cached at all.

### Pieces that are never cached

In the templates behind the page, look at **Cache Rules**. Each one set to **Uncached** runs its code and database queries for every visitor. Keep that for pieces that really differ per visitor, and make them small.

Two settings weaken caching for the whole site. `cs.nocache` turns off page caching on disk for debugging and leaves only the copy in memory. Oracle warns against leaving it on. `ss.flushall` empties the whole Satellite Server cache whenever a single asset is updated.[^3] Check that both are `false` on the delivery system.

### Too many pieces

A page can also be cut into too many parts. Oracle's guideline is six to ten cached main pieces per page.[^1] The number grows by itself, because `render:calltemplate` makes a separate piece unless told otherwise.[^2] The `style` attribute controls this:

| `style` | What happens | Use it when |
|---|---|---|
| `pagelet` (default) | Cached separately on Satellite Server | The piece is shared by many pages |
| `embedded` | Can be cached on WebCenter Sites, and is part of its parent on Satellite Server | The items of a list |
| `element` | Runs as part of its parent, with no cache of its own | The piece shows the same asset as its parent |

A list of ten products with the default style takes ten round trips to a remote Satellite Server. With `embedded` and a cached list around it, it takes one.[^1] If the templates cannot be changed, Oracle suggests using the Satellite Server on the same machine instead of a remote one.[^1]

### Slow after every publish

Publishing removes the affected copies, and the next visitor waits for a new one. Three things help:

- **Share pieces between pages.** If the side menu receives the ID of the current article, there is one copy of the menu per article, and all of them expire together. Pass it the ID of the section page instead.[^1]
- **Avoid `render:unknowndeps`** where the code can name the assets it uses. A page marked this way is rebuilt after every publish, needed or not.[^9]
- **Rebuild before visitors arrive.** Pages are otherwise rebuilt only on request. With RealTime publishing, you can list the home page and other busy pages in the `FW_RegenCriteria` table and point the `regen.servers` property at the delivery server. The listed pages are then rebuilt during publishing if their content changed.[^4]

On a remote Satellite Server you can also set `serveStale=true`. For the first 30 minutes after a change, visitors get the old piece while the new one is built in the background. After that they wait as usual.[^4] Do not use it if a correction must be visible at once.

## Images

Images stored as assets are sent exactly as they were uploaded.[^7] A photo straight from a camera stays that size until someone sets up a smaller version.

There is a built-in **ImageOptimizationFilter** for images stored as flex assets. It was made for mobile sites and saves one smaller version per group of devices.[^5] To set it up:[^5]

1. Create a filter of that type and enter the name of your image attribute.
2. Add the filter to your site's image definition.
3. Create one more attribute per device group, named after the original with the group's suffix, such as `imageFile_Touch`.
4. Under **Mobility > Image Properties**, set the target size as a percentage of the original.
5. Add `optimize='true'` to the `render:getbloburl` tag in the templates.
6. Open and save every existing image. The filter runs only when an image is saved.

It has limits. Sizes are percentages, so a huge original still gives a large result. Oracle's example uses JPEG, PNG, BMP and GIF, with no mention of WebP or AVIF,[^5] and the 12.2.1.3 release notes say GIFs are not optimized.[^6] For [modern formats and exact widths](doc:concepts/web-performance/image-optimization), resize before upload or use an image service or CDN in front of the site.

Then check three more things:

- **`bs.security`.** When it is on, the image servlet's cache is disabled.[^1] It protects private files, so find out why it was turned on before you change it.
- **Browser caching.** Look at the `Cache-Control` header of an image. You can set it on the image tag with `blobheadername1="Cache-Control"` and a matching `blobheadervalue1`.[^8] If the header does not appear, check that the property `bs.validheadernames` allows it.[^3] Use a long time only if the address changes when the image does.
- **Priority.** Attributes for the `<img>` tag are passed with `render:argument`.[^8] For the main image of the page, add this inside `render:satelliteblob` (we have not run it on a live installation):

```jsp
<render:argument name="fetchpriority" value="high"/>
```
