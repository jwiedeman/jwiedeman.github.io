---
title: Slow loading (LCP)
summary: Improve IBM WCM LCP by enabling servlet caching, optimizing content spot rendering, and compressing WebDAV-served media assets.
status: imported
order: 3
---

## What is LCP?

Largest Contentful Paint measures when the largest content element becomes visible. Google recommends LCP under 2.5 seconds. IBM Web Content Manager (WCM) runs on WebSphere Portal, a Java-based enterprise platform. LCP is heavily influenced by servlet caching, portlet rendering chains, and WCM content retrieval.

## IBM WCM-Specific LCP Causes

- **Servlet cache disabled or misconfigured** -- WCM without DynaCache serves every page through the full portlet rendering pipeline, resulting in 2-5s TTFB
- **Portlet rendering chain** -- each portlet on a page makes its own WCM content query, creating sequential processing
- **Unoptimized DAM images** -- WCM's file resources serve originals without image processing
- **Theme resource aggregation disabled** -- WebSphere Portal themes can aggregate CSS/JS but this is off by default
- **WCM rendering plugins** -- custom rendering plugins can add significant processing time per content item

## Fixes

### 1. Enable DynaCache for WCM Content

Configure WebSphere Portal's DynaCache for WCM rendered content:

```xml
<!-- In WCM cache configuration (WP ConfigService) -->
<!-- Navigate to: Portal Admin > Portal Settings > Web Content > Cache -->
<cache-instance name="WCM_CONTENT_CACHE">
  <cache-entry>
    <class>servlet</class>
    <name>/wps/wcm/connect/*</name>
    <property name="ExpirationTime">3600</property>
    <property name="DependencyId">wcm_content</property>
  </cache-entry>
</cache-instance>
```

Or via the WAS Admin Console:
1. Navigate to **Resources > Cache Instances > DynaCache**
2. Create a cache instance for WCM content URLs
3. Set expiration to 3600 seconds for static content

### 2. Optimize Content Spots

WCM content spots trigger content retrieval queries. Reduce their overhead:

```html
<!-- In your WCM presentation template -->
<!-- BAD: Multiple content spots with individual queries -->
[Component name="spot1"]
[Component name="spot2"]
[Component name="spot3"]

<!-- GOOD: Single content list with limited fields -->
[Component name="main_content" compute="always" start="0" results="10"]
```

### 3. Enable Theme Resource Aggregation

WebSphere Portal themes can combine CSS/JS files:

```json
// In your theme's metadata (theme.json or profile)
{
  "resourceAggregation": {
    "enabled": true,
    "compressCSS": true,
    "compressJS": true,
    "combineCSS": true,
    "combineJS": true
  }
}
```

Enable via Portal Admin: **Theme Analyzer > Resource Aggregation > Enable**.

### 4. Optimize Image Delivery

WCM serves images through its content URL. Add caching and size parameters:

```html
<!-- In WCM presentation templates, add dimensions and preload -->
<img
  src="[Component name='hero_image' format='url']"
  width="1920" height="600"
  alt="[Property type='content' context='current' field='title']"
  loading="eager"
  fetchpriority="high"
/>

<!-- Add preload in the theme head -->
<link rel="preload" as="image" href="[Component name='hero_image' format='url']" />
```

### 5. Configure CDN for Static Assets

Place a CDN in front of WCM's static resource servlet:

```
# CDN configuration for WCM assets
Origin: https://your-portal.com/wps/wcm/connect/
Cache-Control: public, max-age=86400
# Cache images, CSS, JS from WCM
```

## Measuring LCP on IBM WCM

1. **WebSphere Portal Performance Monitoring** -- enable PMI (Performance Monitoring Infrastructure) for servlet response times
2. **DynaCache statistics** -- check hit rates at WAS Admin Console > Monitoring > DynaCache
3. **PageSpeed Insights** -- test key portal pages
4. **Java profiling** -- use IBM Health Center or JConsole to profile WCM content retrieval time

## Analytics Script Impact

WCM analytics is typically added via Portal theme modules or WCM HTML components:
- Use theme resource aggregation to combine analytics with other JS
- Ensure analytics scripts load asynchronously
- IBM Digital Analytics (Coremetrics) integration should use async loading
