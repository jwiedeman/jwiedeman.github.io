---
title: Add scripts and tags
summary: Put site-wide scripts in the layout template. Where to edit it, why it may be locked on a live site, and how to let editors change a tag ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.umbraco.com/umbraco-cms/18.latest/develop-with-umbraco/templating-and-rendering/templates
  - https://docs.umbraco.com/umbraco-cms/18.latest/run-in-production/runtime-modes
  - https://docs.umbraco.com/umbraco-cms/18.latest/develop-with-umbraco/caching/website-output-caching
  - https://docs.umbraco.com/umbraco-cms/18.latest/run-in-production/infrastructure-and-ops/health-check/guides/contentsecuritypolicy
order: 1
---

Umbraco has no field for tracking code. Scripts go in the **layout template**: the Razor file in `Views/` that contains `<html>` and `@RenderBody()`. Its name differs per project. Open any page template and look at the `Layout = "..."` line at the top to find it.

## Every page

```html
<head>
    <script async src="https://example.com/tag.js"></script>
    @RenderSection("Head", false)
</head>
<body>
    @RenderBody()
    @RenderSection("Scripts", false)
</body>
```

Edit the file in the project and deploy it like other code. You can also open it in the backoffice under **Settings → Templates**, but use that for local work only:

- In **Production** runtime mode, templates cannot be edited in the backoffice. Changes appear after a rebuild.
- A change made on a live server is overwritten by the next deployment if it is not in source control.

In Razor files `@` starts code. Write `@@` when a script needs a literal `@`.

## One template

The `RenderSection` lines above let a page template add its own code. `false` makes them optional; without it, every template that lacks the section throws an error.

```html
@section Head {
    <script async src="https://example.com/tag.js"></script>
}
```

## Let editors change the ID

Add a text property, such as `tagId`, to the document type of the home page. Read it in the layout:

```html
@{
    var tagId = Model.Root()?.Value<string>("tagId");
}
@if (!string.IsNullOrWhiteSpace(tagId))
{
    <script async src="https://example.com/tag.js" data-site="@tagId"></script>
}
```

This works for several sites in one installation, because each has its own root page. Store only the ID. A property that holds raw script lets every editor run code on the site.

Keep the ID in `appsettings.json` instead if it should differ between test and live.

## Leave out previews

```html
@if (!UmbracoContext.InPreviewMode)
{
    <script async src="https://example.com/tag.js"></script>
}
```

## Caching and security headers

- **Output caching** is off by default. When it is on, the stored HTML goes to every anonymous visitor, so do not print personal values into scripts. Previews and logged-in members are not cached.
- **Content-Security-Policy** exists only if your project or host adds it. Allow the script's domain in `script-src`. Inline scripts need a nonce. Umbraco creates one per request for the backoffice (`ICspNonceService`) and you can use the same one in your templates.
- **Headless sites** that use the Content Delivery API do not use these templates. Add the script in the front-end project.

Razor pages reload fully on navigation.

## Check that it works

View the source of a published page while logged out of the backoffice, and search for the script's domain. If it is missing, the page may use a different layout template, or the live site may not have been redeployed.
