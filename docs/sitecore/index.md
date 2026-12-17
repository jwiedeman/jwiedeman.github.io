---
title: Sitecore
summary: An enterprise content platform sold as self-hosted XM and XP, and as the hosted SitecoreAI service.
status: imported
---

Sitecore is an enterprise content management and personalization vendor founded in 2001. "Sitecore" can mean quite different products, and the answer to most technical questions depends on which one you run:

| Product | What it is | Who renders the page |
|---|---|---|
| XM | Self-hosted .NET content management | Sitecore (MVC, SXA) or a separate front end |
| XP | XM plus visitor tracking, personalization and the xDB contact database | Same as XM |
| XC | Commerce add-on for XP. Its documentation stops at version 10.3, while XP's continues to 10.5 | Same as XP |
| SitecoreAI | Hosted service. Some of its tooling still uses the earlier name, XM Cloud | A separate front end, normally Next.js with the Content SDK |

It suits large organizations with developers on hand, many sites or languages, and strict editorial workflow. A small team gets little from it that a simpler CMS would not give.

To add scripts, see [add scripts and tags](doc:sitecore/setup/add-scripts).

The examples below are for self-hosted XM and XP.

## Data Layer Setup

### MVC Rendering (Server-Side)

Create a dedicated rendering that pushes page-level metadata into the data layer. Register it in the `head` placeholder of your layout:

```csharp
// Controllers/AnalyticsDataLayerController.cs
using Sitecore.Mvc.Controllers;
using Sitecore.Mvc.Presentation;
using System.Web.Mvc;

public class AnalyticsDataLayerController : SitecoreController
{
    public ActionResult DataLayer()
    {
        var item = RenderingContext.Current.ContextItem
                   ?? Sitecore.Context.Item;

        var model = new
        {
            page_title = item.DisplayName,
            page_id = item.ID.ToString(),
            template_name = item.TemplateName,
            language = Sitecore.Context.Language.Name,
            site_name = Sitecore.Context.Site.Name,
            is_authenticated = Sitecore.Context.User.IsAuthenticated
        };

        ViewBag.DataLayerJson = Newtonsoft.Json.JsonConvert
            .SerializeObject(model);

        return View();
    }
}
```

```html
<!-- Views/AnalyticsDataLayer/DataLayer.cshtml -->
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push(@Html.Raw(ViewBag.DataLayerJson));
</script>
```

### JSS Layout Service (Headless)

In headless mode, the Layout Service returns JSON for each component. Extend the context data sent to the client by adding a custom Layout Service context extension:

```csharp
// Pipelines/GetLayoutServiceContext/AddAnalyticsContext.cs
using Sitecore.JavaScriptServices.Configuration;
using Sitecore.LayoutService.ItemRendering.Pipelines.GetLayoutServiceContext;

public class AddAnalyticsContext : IGetLayoutServiceContextProcessor
{
    public void Process(GetLayoutServiceContextArgs args)
    {
        var item = args.RenderedItem;
        args.ContextData.Add("analytics", new
        {
            pageId = item?.ID.ToString(),
            templateName = item?.TemplateName,
            language = Sitecore.Context.Language.Name,
            siteName = Sitecore.Context.Site.Name
        });
    }
}
```

On the Next.js frontend, read this context and push it:

```tsx
// src/lib/analytics.ts
import { LayoutServiceData } from '@sitecore-jss/sitecore-jss-nextjs';

export function pushPageData(layoutData: LayoutServiceData) {
  const ctx = layoutData.sitecore.context as Record<string, unknown>;
  const analytics = ctx.analytics as Record<string, string>;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    page_id: analytics?.pageId,
    template_name: analytics?.templateName,
    language: analytics?.language,
    site_name: analytics?.siteName,
  });
}
```

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Scripts missing on some pages | Rendering cache serves static HTML without the data layer rendering | Set `Cacheable = false` on the analytics rendering or add `VaryByData` so cache keys include page context |
| Data layer empty in JSS app | Layout Service context extension not patched into the pipeline | Add your processor to `getLayoutServiceContext` in a Sitecore config patch file |
| GTM fires before data layer ready | GTM script loads ahead of the data layer push in the head placeholder | Move the data layer `<script>` above the GTM snippet in the layout view, or use a GTM trigger on `dataLayer` variable availability |
| Personalized content skews analytics | Sitecore personalization rules swap components but analytics tracks the original rendering | Include the active personalization rule ID in the data layer so you can segment reports |
| JSS hydration mismatch errors | Server-rendered data layer HTML differs from client render | Use `useEffect` to push data layer events client-side only, avoiding SSR/CSR mismatches |
| Multi-site GTM container wrong | Sitecore multi-site setup loads the same layout for all sites | Use `Sitecore.Context.Site.Name` to conditionally render different GTM container IDs per site |
| CSP blocks inline scripts | Sitecore's Content Security Policy header blocks inline `<script>` | Add a nonce to inline scripts and configure the CSP `script-src` directive to include `'nonce-{value}'` and GTM domains |
| Layout Service returns 404 for components | Missing rendering definition in Sitecore or incorrect component name mapping | Verify the component is registered in both Sitecore and the JSS app manifest |
