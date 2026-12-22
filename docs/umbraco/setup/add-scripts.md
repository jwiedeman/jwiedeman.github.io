---
title: Add scripts and tags
summary: Put site-wide scripts in the layout template. Where to edit it, why it may be locked on a live site, and how to let editors change a tag ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/templates
    quotes:
      - 'A Template can use another Template as its Layout Template to reuse a shared structure, such as the header and footer, across multiple pages.'
      - 'The code from the Template replaces the @RenderBody() tag in the Layout Template.'
      - 'you can manually change the value of the Layout variable in the Template using the name of the Template file'
      - 'if you want to be able to add HTML to your <head> tags, you would add the tag there'
      - 'whenever a mandatory named section is missing, it will result in errors on your website'
      - 'You can also manage Templates from the Settings section in the Umbraco backoffice.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/managing-views-and-assets
    quotes:
      - 'In Production runtime mode, creating, editing, renaming, and deleting templates and partial views in the backoffice is blocked entirely.'
      - 'The next deployment can also overwrite them.'
      - 'backoffice changes take effect immediately only in BackofficeDevelopment mode (the default)'
      - 'with the Umbraco.Cms.DevelopmentMode.Backoffice package installed. Otherwise, you must rebuild and restart the site.'
  - url: https://learn.microsoft.com/en-us/aspnet/core/mvc/views/razor?view=aspnetcore-10.0
    quotes:
      - 'To escape an @ symbol in Razor markup, use a second @ symbol'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/application-code/common-pitfalls
    quotes:
      - 'This will traverse up the tree until it reaches an ancestor node with a level of one.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Core/Web/IUmbracoContext.cs
    quotes:
      - 'Gets a value indicating whether the current user is in a preview mode and browsing the site'
      - 'bool InPreviewMode { get; }'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/caching/website-output-caching
    quotes:
      - 'Output caching is disabled by default.'
      - 'the server caches the full rendered HTML response and serves it directly for subsequent requests'
      - 'Preview mode requests.'
      - 'Authenticated member requests.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/infrastructure-and-ops/health-check/guides/contentsecuritypolicy
    quotes:
      - 'You can add the header using custom middleware or a third-party library'
      - 'Umbraco generates a per-request nonce through the ICspNonceService and applies it to backoffice script tags automatically.'
      - 'All other inline scripts remain blocked.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-17.3.0/src/Umbraco.Core/Security/ICspNonceService.cs
    quotes:
      - 'ICspNonceService'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/headless-and-apis/content-delivery-api
    quotes:
      - 'It allows you to retrieve your content items in a JSON format and use your preferred technology to present them'
  - url: https://docs.umbraco.com/umbraco-forms/19.latest/developer/rendering-scripts
    quotes:
      - 'Forms adds a nonce to the script tags it renders.'
order: 1
---

Scripts go in the **layout template**, the Razor file in `Views/` that holds `<html>` and `@RenderBody()`. The page templates are poured into it.[^1] Its name differs per project. Open any page template and read the `Layout = "..."` line at the top to find it.[^1]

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

Edit the file in the project and deploy it like other code. You can also open it in the backoffice, in the **Settings** section under **Templates**,[^1] but use that for local work only:

- In **Production** runtime mode, the backoffice refuses to edit templates.[^2]
- Outside Production, an edit shows at once only in the default `BackofficeDevelopment` mode with the `Umbraco.Cms.DevelopmentMode.Backoffice` package installed. Otherwise you must rebuild and restart.[^2]
- The next deployment can overwrite an edit made on a live server.[^2]

In Razor files `@` starts code. Write `@@` when a script needs a literal `@`,[^3] as in `"@@context"` in structured data.

## One template

The `RenderSection` lines above let a page template add its own code to the head.[^1] `false` makes them optional. With `true`, every template that lacks the section throws an error.[^1]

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

`Root()` climbs from the current page to the top of its tree,[^4] so several sites in one installation can each have their own ID. Store only the ID. A property that holds raw script lets every editor run code on the site.

Keep the ID in `appsettings.json` instead if it should differ between test and live.

## Leave out previews

Editors previewing drafts load the real templates, tags included. Umbraco says when a page is a preview:[^5]

```html
@if (UmbracoContext?.InPreviewMode != true)
{
    <script async src="https://example.com/tag.js"></script>
}
```

We have not run the samples on this page against a live site.

## Caching and security headers

- **Output caching** is off by default. When it is on, one stored copy of the HTML goes to many visitors, so do not print personal values into scripts. Previews and logged-in members are not cached.[^6]
- **Content-Security-Policy** exists only if your project or host adds it.[^7] Allow the script's domain in `script-src`. A strict policy blocks inline scripts that lack a nonce. Umbraco makes one per request with `ICspNonceService`, but adds it only to backoffice scripts[^7] and those of Umbraco Forms,[^10] so your templates must add it to their own. The service is available from version 17.3.[^8] Do not combine a nonce with output caching: the stored page repeats the same nonce to everyone.
- **Headless sites** get JSON from Umbraco and draw the page elsewhere.[^9] Add the script in that front-end project.

## Check that it works

View the source of a published page while logged out of the backoffice, and search for the script's domain. If it is missing, the page may use a different layout template, or the live site may not have been redeployed. If it is there but nothing arrives, see [Events not firing](doc:umbraco/troubleshoot/events-not-firing).
