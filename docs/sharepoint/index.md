---
title: SharePoint
summary: SharePoint is Microsoft's platform for intranets, team sites and document storage, mostly used as part of Microsoft 365.
status: imported
---

SharePoint is Microsoft's platform for intranets, team sites and document libraries. Most organizations use **SharePoint Online**, which comes with Microsoft 365. **SharePoint Server** is the version you run yourself.

It is made for signed-in staff and not for public websites. Use a normal content management system for a marketing site.

To add tracking code, see [Add scripts and tags](doc:sharepoint/setup/add-scripts). It needs a developer and an administrator. If you only want basic numbers, SharePoint has its own usage reports for sites and pages, and these need no code.

## How it works

SharePoint provides two distinct page architectures with different analytics injection methods:

**Modern Pages (SharePoint Online / SharePoint 2019+):**
- Built on the SharePoint Framework (SPFx)
- Analytics code deployed via SPFx Application Customizers (global scripts) or SPFx Web Parts (page-level)
- No direct `<head>` or template editing
- All customizations packaged as SPFx solutions (.sppkg)

**Classic Pages (SharePoint 2013/2016/on-prem):**
- Master pages and page layouts control HTML output
- Direct `<head>` injection via master page editing or `ScriptLink` custom actions
- UserCustomAction API for deploying scripts without master page changes

On modern pages, an Application Customizer runs your code on every page. It also has `Top` and `Bottom` placeholders for visible content such as a banner. They are areas of the page body, not the `<head>`.

## Data Layer Implementation

The SPFx Application Customizer has access to the SharePoint page context, which provides rich metadata for the data layer:

```typescript
private _buildExtendedDataLayer(): void {
    const ctx = this.context;
    const pageContext = ctx.pageContext;

    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
        // Site context
        'spSiteId': pageContext.site.id.toString(),
        'spSiteUrl': pageContext.site.absoluteUrl,
        'spWebId': pageContext.web.id.toString(),
        'spWebTitle': pageContext.web.title,
        'spWebTemplate': pageContext.web.templateName,

        // Page context
        'spPageTitle': document.title,
        'spPageUrl': window.location.pathname,
        'spListId': pageContext.list?.id?.toString() || '',
        'spListTitle': pageContext.list?.title || '',
        'spListItemId': pageContext.listItem?.id || '',

        // User context
        'spIsExternalUser': pageContext.user.isExternalGuestUser,

        // Environment
        'spEnvironment': pageContext.legacyPageContext?.env || 'production',
        'spIsModern': true,
        'spCulture': pageContext.cultureInfo.currentCultureName,

        // Hub site
        'spHubSiteId': pageContext.legacyPageContext?.hubSiteId || '',
    });
}
```

For Classic pages, build the data layer from the `_spPageContextInfo` global:

```html
<script>
window.dataLayer = window.dataLayer || [];
if (typeof _spPageContextInfo !== 'undefined') {
    window.dataLayer.push({
        'spSiteUrl': _spPageContextInfo.siteAbsoluteUrl,
        'spWebUrl': _spPageContextInfo.webAbsoluteUrl,
        'spWebTitle': _spPageContextInfo.webTitle,
        'spPageTitle': document.title,
        'spListId': _spPageContextInfo.listId || '',
        'spListTitle': _spPageContextInfo.listTitle || '',
        'spPageItemId': _spPageContextInfo.pageItemId || '',
        'spIsModern': false,
        'spCulture': _spPageContextInfo.currentCultureName
    });
}
</script>
```

Names, login names and email addresses are also available in both objects. They are left out on purpose: Google Analytics forbids sending them.

## Common Issues

**SPFx Application Customizer loads after page render.** The customizer's `onInit` fires after the SharePoint shell loads, meaning the GTM script loads later than a traditional `<head>` injection. This can cause missed pageview events if GTM fires before the data layer is built. Use `dataLayer.push` with the `event` key to trigger GTM tags after the data layer is ready.

**Single-page application navigation.** Modern SharePoint uses client-side navigation between pages. The page does not fully reload, so `page_view` events may not fire on navigation. Implement a navigation listener in your Application Customizer:

```typescript
this.context.application.navigatedEvent.add(this, () => {
    (window as any).dataLayer.push({
        event: 'spa_navigation',
        spPageUrl: window.location.pathname,
        spPageTitle: document.title,
    });
});
```

**Duplicate script injection.** If the Application Customizer is deployed tenant-wide and also added at the site level, the GTM script may load twice. Always check for existing GTM script tags before injecting.

**Classic vs Modern page detection.** Some SharePoint sites use a mix of Classic and Modern pages. Your analytics solution must handle both. Check for the presence of `_spPageContextInfo` (Classic) vs. the SPFx context to determine the page type.

## Platform-Specific Considerations

SharePoint analytics implementations must account for the tenant/site/web hierarchy. A single tenant may contain hundreds of site collections, each with multiple subsites. Tenant-wide SPFx deployment (via the tenant App Catalog) is the most efficient way to deploy analytics globally.

User identity is always available in SharePoint (users must be authenticated). This means you can implement user-level analytics tracking without additional login flows, but you must comply with your organization's privacy policies regarding user tracking on intranet sites.

SharePoint Online's `ClientSideComponentProperties` allows configuring the Application Customizer per site. Use this to pass different GTM container IDs to different sites if needed:

```json
{
    "gtmId": "GTM-SITE-SPECIFIC"
}
```

For SharePoint on-premises environments, SPFx support depends on the server version. SharePoint 2019 supports SPFx 1.4.1. SharePoint 2016 does not support SPFx natively and requires Classic deployment methods (master pages, custom actions, or script editor web parts).

Microsoft Clarity and Application Insights can be deployed through the same SPFx Application Customizer pattern. For organizations using the full Microsoft analytics stack, Application Insights provides server-side telemetry that correlates with SharePoint's built-in usage analytics available in the SharePoint Admin Center.
