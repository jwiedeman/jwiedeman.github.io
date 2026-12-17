---
title: Oracle WebCenter Sites
summary: Oracle WebCenter Sites is a Java web content management system for large organizations, formerly FatWire Content Server.
status: imported
---

Oracle WebCenter Sites is a web content management system in Java for large organizations. It was called **FatWire Content Server** until Oracle took it over, and old documentation uses that name. You run it yourself on WebLogic, on your own servers or in Oracle's cloud.

It is still developed. Version 14.1.2 came out in December 2024 and has since received a new interface for editors. Sites on 12c follow the support dates of Oracle Fusion Middleware 12c, so check Oracle's lifetime support policy and plan the upgrade.

People meet it mostly because their organization already has it. It needs specialist developers, who are hard to find. For a new project, compare it with more common platforms first.

To add tracking code, see [Add scripts and tags](doc:oracle-webcenter-sites/setup/add-scripts).

## How it works

Oracle WebCenter Sites (WCS) uses an asset-based content model where every piece of content -- pages, articles, images -- is stored as a typed asset in the database. Pages are rendered through **Templates** and **CSElements**, which are server-side rendering constructs that assemble HTML from asset data.

The request flow:

```
Request → Web Server → Satellite Server (cache) → WebCenter Sites App Server → Template Rendering → HTML
```

**Satellite Server** is the caching/delivery layer. It caches rendered page fragments and full pages, serving them without hitting the application server. This is similar to a reverse proxy cache but integrated directly into the WCS architecture. It uses cache keys based on asset IDs, dimensions, and parameters.

## Platform-Specific Considerations

**Asset model architecture** -- Everything in WCS is an asset with a type and ID. Pages, articles, images, and configuration are all assets. Your data layer should expose the asset type and ID as primary identifiers, since these are the canonical references across the WCS ecosystem.

**Template vs. CSElement** -- Templates are tied to asset types and render full pages. CSElements are reusable fragments that can be called from any Template. Place the GTM container in a CSElement for reuse; place the data layer in a Template-called CSElement that receives the current asset context via `c` (asset type) and `cid` (asset ID) arguments.
