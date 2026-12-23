---
title: Add scripts and tags
summary: Put site-wide scripts in the root Razor layout, or register them as client resources; for editors to change them, you need an add-on or a field of your own.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-saas/docs/host-a-front-end-with-optimizely
    quotes:
      - 'Optimizely CMS (SaaS) is a headless system, so you must develop and host the frontend application separately.'
  - url: https://github.com/episerver/content-templates/blob/main/templates/Alloy.Mvc/Views/Shared/Layouts/_Root.cshtml
    quotes:
      - '<required-client-resources area="Header" />'
      - '<required-client-resources area="Footer" />'
      - '<html lang="@(Model.CurrentPage.Language)">'
  - url: https://world.optimizely.com/csclasslibraries/cms/EPiServer.Web.ContextMode?version=13
    quotes:
      - 'Preview mode when editing.'
      - 'Default View mode.'
  - url: https://docs.optimizely.com/cms-13/docs/on-page-editing-view
    quotes:
      - 'On-page editing lets you edit content directly on the rendered page'
  - url: https://docs.optimizely.com/cms-13/docs/manage-client-resources
    quotes:
      - 'Client resources let you inject CSS, JavaScript, and HTML into rendered pages without modifying templates.'
      - 'The registration runs automatically when templates inherit CMS base classes for Razor pages or controllers'
      - 'A template must render required client resources at least for two default areas.'
      - 'If you do not specify the rendering area explicitly, the Header is the default option.'
      - 'public class ClientResourceRegister: IClientResourceRegistrator {'
      - 'should take a dependency on Microsoft.AspNetCore.Http.IHttpContextAccessor'
  - url: https://docs.optimizely.com/cms-12/docs/client-resources
    quotes:
      - '@Html.RequiredClientResources("Footer")'
  - url: https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/character-encoding
    quotes:
      - 'Compared to the default encoder, the UnsafeRelaxedJsonEscaping encoder is more permissive about allowing characters to pass through unescaped'
      - 'It doesn''t escape HTML-sensitive characters such as <, >, &, and ''.'
  - url: https://docs.optimizely.com/cms-12/docs/google-analytics-for-optimizely
    quotes:
      - 'This option will open a text area to enter the custom tracking script code.'
      - 'You can also add a custom script to support Google Tag Manager instead.'
      - 'will add the custom script to pages footer'
  - url: https://docs.optimizely.com/cms-13/docs/content-security-policy
    quotes:
      - 'By default, embedded JavaScripts are disabled when CSP is enabled.'
      - 'apps that use Client Resources functionality fail to load'
      - 'Retrieve the generated nonce with ICspNonceService and add it to the script directive in the policy'
      - 'In either case, add strict-dynamic to the script directive in the policy for best support.'
  - url: https://docs.optimizely.com/cms-13/docs/explore-caching-methods-in-optimizely-cms-13
    quotes:
      - 'CMS has no built-in output caching of HTML responses.'
  - url: https://docs.optimizely.com/dxp/docs/configure-cache-headers
    quotes:
      - 'Optimizely does not have caching enabled for the default hostnames of integration environments or deployment slots'
order: 1
---

This page covers CMS 12 and 13, where your .NET application draws the pages. CMS (SaaS) is headless,[^1] so there the script goes in your front end.

Adding a script is a code change and a deployment. We found no setting in Optimizely's documentation for pasting header code into the CMS itself. If marketing needs to add tags without a developer, deploy a tag manager once.

## In the layout

Open the root layout. In Optimizely's Alloy demo site it is `Views/Shared/Layouts/_Root.cshtml`.[^2] In other projects it is often `Views/Shared/_Layout.cshtml`.

```cshtml
@using EPiServer.Web
@inject IContextModeResolver ContextModeResolver

<head>
    <required-client-resources area="Header" />
    @if (ContextModeResolver.CurrentMode == ContextMode.Default)
    {
        <script async src="https://example.com/tag.js"></script>
    }
</head>
```

`Default` is the mode for visitors. `Edit` and `Preview` are the modes inside the CMS.[^3] The check matters because editors work on the real, rendered page.[^4] Without it, their edits and previews load the script and can count as visits.

A page whose view uses a different layout, or none, does not get the script. Look for `Layout =` in the views of landing pages and campaign pages.

## As a client resource

Client resources add a script without touching the templates.[^5] Use them in an add-on, or to decide in code which pages get a script. We have not run this sample against a live site:

```csharp
using EPiServer.Framework.Web.Resources;
using EPiServer.Web;

[ClientResourceRegistrator]
public class TagRegistrator : IClientResourceRegistrator
{
    private readonly IContextModeResolver _contextMode;

    public TagRegistrator(IContextModeResolver contextMode) => _contextMode = contextMode;

    public void RegisterResources(IRequiredClientResourceList requiredResources)
    {
        if (_contextMode.CurrentMode != ContextMode.Default) return;
        requiredResources.RequireScript("https://example.com/tag.js").AtFooter();
    }
}
```

If the script does not appear, check these:[^5]

- The layout has to render both areas, `Header` and `Footer`. Add-ons rely on them too, so do not remove one that looks empty.
- The registration runs by itself only if your controllers or Razor pages inherit from the CMS base classes.
- A resource with no area goes in the header.

The two areas are written `<required-client-resources area="Footer" />`[^5] or, in older templates, `@Html.RequiredClientResources("Footer")`.[^6]

## Page details in a data layer

The layout can print the page's type, ID and language for a tag manager to read. Build an object and serialize it. If you paste values between quotes instead, the first page name with an apostrophe breaks the script.

```cshtml
@using EPiServer
@{
    var pageData = System.Text.Json.JsonSerializer.Serialize(new
    {
        pageType = Model.CurrentPage.GetOriginalType().Name,
        contentId = Model.CurrentPage.ContentLink.ID,
        language = Model.CurrentPage.Language.Name
    });
}
<script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push(@Html.Raw(pageData));
</script>
```

Place it above the tag manager. `Html.Raw` is safe here because the default serializer escapes characters such as `<` and `&`. Do not switch it to `UnsafeRelaxedJsonEscaping`, which leaves them in.[^7] The sample expects the layout's model to have a `CurrentPage`, as Alloy's does,[^2] and we have not run it against a live site. What belongs in the layer is covered under [data layers](doc:concepts/tracking/data-layers).

## Letting editors change it

Add a text property to your start page or settings type and print it in the layout. Store an ID, not a block of code: a property that accepts raw script lets any editor run code for every visitor.

Optimizely's [Google Analytics add-on](doc:optimizely-cms/with/google-analytics) has a box for a custom script, which Optimizely says can also hold Google Tag Manager. It prints in the footer.[^8]

## Content-Security-Policy

A policy that blocks inline scripts also blocks add-ons that use client resources.[^9] Turn on Optimizely's nonce support in `Startup`:

```csharp
services.AddContentSecurityPolicyNonce();
```

Then read the value from `ICspNonceService`, put it in your policy header and on your own script tags. Optimizely also recommends [`'strict-dynamic'`](doc:concepts/security/csp-violations).[^9]

## Check that it is live

1. Open the public address in a private window and search the page source for the script.
2. Open the same page in edit mode and confirm that the script is **not** there.
3. If the public page is still old, a cache is holding it. The CMS does not store finished HTML by itself,[^10] so look for caching your team added, and [purge the CDN](doc:optimizely-cms/troubleshoot/common-problems#visitors-see-an-old-version).

A test on an integration address does not prove much about caching, because Optimizely's CDN does not cache those addresses.[^11]
