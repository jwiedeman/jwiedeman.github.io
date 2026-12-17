---
title: Add scripts and tags
summary: Add scripts to the element or layout that prints the page head. Developers do this in code, and Satellite Server can keep serving the old version until its cache is flushed.
applies_to: WebCenter Sites 12c and 14c
status: imported
sources:
  - https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/coding-elements-templates-and-cselements.html
  - https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/develop/understanding-page-design-and-caching.html
order: 1
---

WebCenter Sites has no field for tracking code. The HTML comes from code that your own team or an implementation partner wrote, so the file names differ in every project.

## Find the page head

Look for the code that prints `<head>`. It is usually one of these:

| Project type | Where |
|---|---|
| Older, tag-based | A **CSElement** or Template, often called from each page's wrapper with `<render:callelement>` |
| Newer, MVC | A layout view that the page controllers share |

If each page layout prints its own `<head>`, put the script in one CSElement and call it from each. A change then happens in one place.

## Add the script

The element:

```jsp
<%@ taglib prefix="cs" uri="futuretense_cs/ftcs1_0.tld" %>
<cs:ftcs>
<script async src="https://example.com/tag.js"></script>
</cs:ftcs>
```

The call, inside `<head>`:

```jsp
<render:callelement elementname="MySite/Common/TrackingScripts" />
```

Make the change in the development environment and publish it through the normal process. A direct change on the delivery servers is lost at the next publish.

If several sites share the element, read the ID from an asset that belongs to the site. Store only the ID, not the whole script.

## Caching

Pages are cached in two places: in WebCenter Sites and in Satellite Server.

- `<render:callelement>` does not create its own cache entry. The script is stored with whatever page or pagelet calls it.
- After you publish, old copies stay until they expire or are flushed. When an element changes outside the publishing process, flush the cache by hand.
- Oracle advises against caching the outer page, only the pagelets in it. A script printed by the outer page then updates at once.
- Never print visitor details into a cached pagelet. The next visitor would receive them.

Oracle also discourages setting `cachecontrol` on individual calls, because the same pagelet can then be cached in two ways.

## Editing and preview

The same templates run in the editing and preview interfaces. Without a check, staff activity is tracked. The simplest reliable way is to load the script only on the delivery servers, for example by comparing the host name.

## Check that it works

Open the live site from outside the company network and view the source. Test a page that was already cached and one that was just published. If only the new page has the script, the cache still needs flushing.
