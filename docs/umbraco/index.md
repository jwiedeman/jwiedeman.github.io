---
title: Umbraco
summary: Umbraco is an open-source content management system built on Microsoft .NET.
status: imported
---

Umbraco is an open-source content management system built on Microsoft .NET. Umbraco HQ in Odense, Denmark, develops it and sells hosting (Umbraco Cloud), support and add-ons such as Umbraco Commerce.

It suits organizations that already work with .NET developers. It comes with no ready-made themes: a developer defines the content types and writes the templates. Choose something else if you want a site without a developer.

To add tracking code, see [Add scripts and tags](doc:umbraco/setup/add-scripts).

## How it works

Umbraco renders pages through ASP.NET Core Razor views with a layout hierarchy. The master layout (typically `_Layout.cshtml`) defines the outer HTML structure and calls `@await RenderSectionAsync("Head", required: false)` and `@RenderBody()`. Analytics scripts inject at two levels: the master layout for global scripts, and partial views for page-type-specific data.

**Razor view inheritance** in Umbraco follows ASP.NET Core conventions. `_Layout.cshtml` wraps all pages. Individual templates (e.g., `HomePage.cshtml`, `ArticlePage.cshtml`) set `Layout = "_Layout.cshtml"` and define sections. The `@RenderSection("Scripts", required: false)` pattern lets child templates inject page-specific scripts into the layout. For analytics, you place GTM in the layout and page-specific data layer pushes in sections or partial views.

**Content models** in Umbraco define document types with properties (text, media, content picker, etc.). These properties are accessible in Razor views via strongly-typed models. When building a data layer, you pull values from `Model.Value<string>("propertyAlias")` or the strongly-typed `Model.PropertyAlias` syntax with ModelsBuilder. This means your data layer content comes directly from the CMS content tree.

**Output caching** of rendered pages is optional and off by default. When it is on, anonymous visitors get a stored copy for a short time, including any data layer values printed into it. Previews and logged-in members are not cached.

**Content Delivery API** (Umbraco 12+) enables headless delivery. When using the Delivery API, Umbraco serves JSON instead of HTML. Analytics implementation shifts entirely to the frontend framework consuming the API. The server-side Razor-based approaches described below do not apply to headless implementations.

**ModelsBuilder** generates strongly-typed C# classes from document types. This gives you IntelliSense and compile-time checking when accessing content properties in Razor views. Use ModelsBuilder models in your data layer partial views for reliable property access.

## Data Layer Implementation

### Global Data Layer via Partial View

Create `Views/Partials/_DataLayer.cshtml` to push page metadata on every page. Place it before the GTM script in `_Layout.cshtml`:

```html
@using Umbraco.Cms.Core.Models.PublishedContent
@{
    var page = Model as IPublishedContent;
    var contentType = page?.ContentType?.Alias ?? "unknown";
    var pageTitle = page?.Name ?? "";
    var createDate = page?.CreateDate.ToString("yyyy-MM-dd") ?? "";
    var updateDate = page?.UpdateDate.ToString("yyyy-MM-dd") ?? "";
    var parentName = page?.Parent?.Name ?? "";
    var level = page?.Level ?? 0;
}

<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'contentType': '@contentType',
    'pageTitle': '@Html.Raw(pageTitle.Replace("'", "\\'"))',
    'pageCreateDate': '@createDate',
    'pageUpdateDate': '@updateDate',
    'pageLevel': @level,
    'parentSection': '@Html.Raw(parentName.Replace("'", "\\'"))',
    'pageId': '@page?.Id'
});
</script>
```

Include in `_Layout.cshtml` before the GTM partial:

```html
<head>
    @await Html.PartialAsync("_DataLayer")
    <!-- tag scripts go here -->
    <!-- rest of head -->
</head>
```

### Page-Type-Specific Data via Sections

In an article template (`Views/Article.cshtml`), push article-specific metadata:

```html
@inherits Umbraco.Cms.Web.Common.Views.UmbracoViewPage<ContentModels.Article>
@using ContentModels = Umbraco.Cms.Web.Common.PublishedModels

@{
    Layout = "_Layout.cshtml";
}

@section Head {
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'articleAuthor': '@Html.Raw(Model.Author?.Replace("'", "\\'") ?? "")',
    'articleCategory': '@Html.Raw(Model.Category?.Name?.Replace("'", "\\'") ?? "")',
    'articleTags': [@Html.Raw(string.Join(",", (Model.Tags ?? Enumerable.Empty<string>()).Select(t => $"'{t}'")))],
    'articlePublishDate': '@Model.CreateDate.ToString("yyyy-MM-dd")',
    'wordCount': @(Model.BodyText?.ToString()?.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length ?? 0)
});
</script>
}

<article>
    <h1>@Model.Name</h1>
    @Model.BodyText
</article>
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Data layer is empty or undefined on first page load | `_DataLayer.cshtml` partial is included after the GTM script in the layout | Reorder: data layer partial must render before the GTM partial in `<head>` |
| Same data layer values on every page | ASP.NET Core response caching is enabled and caching the full response including inline scripts | Disable response caching for pages with dynamic data layer content, or move user-specific data to a client-side AJAX call |
| Tracking scripts missing on preview pages | Umbraco preview mode uses a different rendering path | Check `UmbracoContext.IsPreview` and conditionally skip analytics in preview mode to avoid polluting data |
| ModelsBuilder model is null in partial view | Partial view was called without passing the model, or the document type does not match | Pass the model explicitly: `@await Html.PartialAsync("_DataLayer", Model)` |
| Content Delivery API responses do not include tracking | Headless mode returns JSON, not HTML; server-side Razor views are not used | Implement analytics entirely in the frontend framework (React, Next.js, etc.) consuming the API |
| Scripts render in Rich Text Editor output | A content editor pasted tracking code into a rich text property | Use content security policies and rich text editor configuration (`appsettings.json` > `Umbraco:CMS:RichTextEditor`) to strip `<script>` tags from RTE output |
| Multi-language site sends all traffic to one GA4 stream | Data layer does not include language/culture information | Add `Model.GetCultureFromDomains()` or `Thread.CurrentThread.CurrentCulture.Name` to the data layer and use it as a GTM variable for stream routing |

## Platform-Specific Considerations

**Umbraco Cloud vs self-hosted.** Umbraco Cloud deployments use a CI/CD pipeline. Changes to Razor views must be committed to the Cloud repository and deployed through the pipeline. You cannot SSH into the server and edit files directly. Self-hosted Umbraco on IIS or Kestrel allows direct file editing but requires manual deployment.

**Backoffice-configurable analytics.** For editor-managed tracking IDs, create a document type for site settings (a single-node content type at the root). Add properties for `gtmContainerId`, `ga4MeasurementId`, etc. Access these values in your layout via `Umbraco.ContentAtRoot().FirstOrDefault(x => x.ContentType.Alias == "siteSettings")?.Value<string>("gtmContainerId")`.

**Block List and Block Grid editors.** Umbraco 10+ uses Block List and Block Grid for structured content. Each block renders via a partial view. If you need to track interactions with specific blocks (accordion opens, tab switches), add `data-*` attributes in the block partial views and use GTM click/visibility triggers.

**Examine (Lucene) search tracking.** Umbraco uses Examine for internal search. To track search queries, hook into the search controller and push a `search` event to the data layer with the query term and result count.
