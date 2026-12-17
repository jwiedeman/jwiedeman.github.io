---
title: Liferay DXP
summary: Liferay DXP is a Java platform for customer portals, intranets and websites, often self-hosted by large organizations.
status: imported
---

Liferay is a Java platform for building portals, intranets and websites. Its strength is sites where people log in: customers, partners, employees. **Liferay DXP** is the paid version with support and cloud hosting. **Liferay Portal CE** is the free community version.

It suits large organizations with Java developers and many user roles. It is too much for an ordinary marketing site.

To add tracking code, see [Add scripts and tags](doc:liferay/setup/add-scripts).

## How it works

Liferay's portal architecture renders pages by assembling portlets within a theme template. The rendering pipeline starts with the theme's `portal_normal.ftl` (FreeMarker template), which defines the outer HTML structure and contains injection points for `<head>` content, portlet containers, and footer scripts. Understanding how Liferay processes themes, portlets, and fragment-based pages determines where and how analytics scripts execute.

**Theme templates** control the page skeleton. `portal_normal.ftl` is the primary template file. It includes FreeMarker variables like `${top_head_include}`, `${bottom_include}`, and `${body_bottom_include}` that Liferay uses to inject portal-level assets. The `<head>` section contains `${top_head_include}` which renders CSS and meta tags, followed by any custom content. The closing `</body>` area contains `${bottom_include}` for JavaScript assets. Custom analytics scripts go between these injection points.

**Portlets** are the building blocks of Liferay pages. Each portlet has its own render lifecycle (`doView`, `processAction`, `serveResource`). Portlet-rendered HTML is sandwiched between the theme's layout containers. Portlets can inject JavaScript via `<aui:script>` tags (AlloyUI) or `<liferay-frontend:component>` tags. These scripts are aggregated and placed at the bottom of the page by default.

**Fragments** are HTML/CSS/JS blocks that content editors compose into pages via the page builder. Fragments execute JavaScript within an isolated scope. For analytics, fragments can push data to `window.dataLayer` when rendered, but their execution order relative to the GTM container depends on fragment placement.

**Caching** in Liferay operates at the portlet level and the page level. Liferay DXP uses Ehcache by default. Page fragments and portlet output are cached separately. When cached portlet content includes data layer pushes, the pushed values are frozen at cache time. Configure portlet cache expiration or use JavaScript-based data population for dynamic values.

## Data Layer Implementation

### Page-Level Data via FreeMarker

In `portal_normal.ftl`, push page metadata before the GTM script:

```freemarker
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'pageTitle': '${htmlUtil.escape(the_title)}',
    'pageUrl': '${htmlUtil.escape(current_url)}',
    'siteId': '${theme_display.getScopeGroupId()}',
    'siteName': '${htmlUtil.escape(theme_display.getScopeGroupName())}',
    'languageId': '${w3c_language_id}',
    'isSignedIn': ${theme_display.isSignedIn()?c},
    <#if theme_display.isSignedIn()>
    'userId': '${theme_display.getUserId()}',
    </#if>
    'layoutFriendlyUrl': '${htmlUtil.escape(layout.getFriendlyURL())}',
    'layoutType': '${layout.getType()}'
});
</script>
```

### Portlet-Level Data Layer

Push data from within a portlet's JSP or FreeMarker view. In a portlet's `view.jsp`:

```jsp
<%@ taglib uri="http://liferay.com/tld/aui" prefix="aui" %>

<aui:script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'event': 'portlet_view',
    'portletId': '<%= portletDisplay.getId() %>',
    'portletTitle': '<%= portletDisplay.getTitle() %>',
    'portletNamespace': '<portlet:namespace />'
});
</aui:script>
```

In a FreeMarker portlet template:

```freemarker
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'event': 'portlet_view',
    'portletId': '${portletDisplay.getId()}',
    'portletTitle': '${htmlUtil.escape(portletDisplay.getTitle())}'
});
</script>
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| GTM does not load on any page | Theme WAR was not deployed, or the theme is not active for the site | Verify theme deployment in `Control Panel > Configuration > Themes` and ensure the site uses your custom theme |
| Data layer pushes fire before GTM is ready | Script order in `portal_normal.ftl` places data layer after GTM, or FreeMarker processing order is unpredictable | Place the `window.dataLayer` initialization and push before the GTM snippet in `portal_normal.ftl` |
| Portlet data layer pushes are missing on cached pages | Liferay portlet caching stores the rendered HTML including `<aui:script>` output | Set portlet `expiration-cache` to `0` in `liferay-portlet.xml` for portlets with dynamic data layer pushes |
| Fragment JavaScript runs multiple times | SPA navigation in Liferay DXP reloads fragments without full page refresh | Guard fragment JavaScript with a flag: `if (!window._fragmentTracked) { window._fragmentTracked = true; /* push */ }` |
| `${theme_display}` variables are empty | FreeMarker template context does not include ThemeDisplay (e.g., in a REST widget template) | Use the `ThemeDisplay` object only in theme and portlet templates; for fragments, use `configuration` and `fragmentElement` |
| Multi-site data goes to wrong GA4 property | Same theme with same GTM container ID deployed across all sites | Use theme settings (per-site configuration) to set different container IDs, or use GTM lookup table variables based on hostname |
| Liferay Analytics Cloud conflicts with GTM | Both Liferay Analytics Cloud and GTM inject tracking scripts, causing duplicate pageview events | Disable pageview tracking in one system; use Liferay Analytics Cloud for portal-specific metrics and GTM for marketing analytics |

## Platform-Specific Considerations

**SPA mode (Single Page Application).** Liferay DXP uses SPA navigation by default (SennaJS). Page transitions do not trigger full page reloads, so `gtm.js` loads once and subsequent navigation does not re-fire the GTM container. Use Liferay's `Liferay.on('endNavigate', function() {})` event to push virtual pageview events to the data layer on SPA transitions.

```javascript
Liferay.on('endNavigate', function(event) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        'event': 'virtual_pageview',
        'page_path': window.location.pathname,
        'page_title': document.title
    });
});
```

**Clustered deployments.** Liferay production environments typically run in a cluster with load balancers. Theme deployments must be synced across all nodes (use Liferay's auto-deploy directory or the marketplace). Verify analytics scripts render on all nodes, not just the node where the WAR was initially deployed.

**OSGi module system.** Liferay DXP is built on OSGi. Custom modules that inject analytics (e.g., a portlet filter that adds data layer content) must be OSGi-compatible. The module's `bnd.bnd` file must export the correct packages. For simple script injection, avoid the OSGi approach and use themes or client extensions instead.

**Liferay Objects (low-code).** Liferay 7.4+ includes Objects for creating custom data models without code. Objects render through a standard portlet framework. Analytics tracking for Object views requires either a custom fragment on the Object display page or a global JavaScript listener for Object-related URLs.

**Staging and Live.** Liferay's Staging environment publishes content to Live. Theme changes made to Staging do not automatically propagate to Live; themes must be deployed to both environments. Ensure your analytics scripts are present in both the Staging and Live themes, or use portal-ext.properties to disable analytics in Staging.
