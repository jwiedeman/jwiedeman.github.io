---
title: Add scripts and tags
summary: Put site-wide scripts in the root Razor layout, or register them as client resources; editors have no field for code unless you build one.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.developers.optimizely.com/content-management-system/docs/client-resources
  - https://docs.developers.optimizely.com/content-management-system/docs/content-security-policy
  - https://docs.developers.optimizely.com/content-management-system/docs/google-analytics-for-optimizely
  - https://github.com/episerver/content-templates
order: 1
---

This page covers CMS 12 and 13, where your .NET application draws the pages. The SaaS version of Optimizely CMS is headless: the script goes in your front end, not in the CMS.

Adding a script is a code change and a deployment. Nothing in the standard interface accepts header code.

## In the layout

Open the root layout. In Optimizely's Alloy template that is `Views/Shared/Layouts/_Root.cshtml`; in other projects it is often `Views/Shared/_Layout.cshtml`.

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

The check matters. Editors work on the real page inside the CMS, so without it every edit and preview loads the script and counts as a visit.

Pages whose controller uses a different layout, or none, do not get the script.

## As a client resource

Use this in an add-on, or to choose pages in code without touching templates.

```csharp
using EPiServer.Framework.Web.Resources;

[ClientResourceRegistrator]
public class TagRegistrator : IClientResourceRegistrator
{
    public void RegisterResources(IRequiredClientResourceList requiredResources)
    {
        requiredResources.RequireScript("https://example.com/tag.js").AtFooter();
    }
}
```

The layout must render the two areas, `Header` and `Footer`, or nothing appears:

```cshtml
@Html.RequiredClientResources("Footer")
```

Templates that leave out the Footer area are a common reason for add-ons that "do not work". If you name no area, the resource goes in the header.

## Letting editors change it

Add a string property to your start page or site settings type, and print it in the layout. Store an ID rather than a block of code. A property that accepts raw script lets any editor run code for every visitor.

Optimizely's free [Google Analytics add-on](doc:optimizely-cms/with/google-analytics) has a custom script box that also accepts code from other tools. It loads in the footer.

## Content-Security-Policy

A policy that blocks inline scripts breaks the CMS interface and add-ons. Register Optimizely's nonce support in `Startup`:

```csharp
services.AddContentSecurityPolicyNonce();
```

Then read the value from `ICspNonceService`, put it in your policy header, and put the same value on your own script tags. Optimizely recommends adding `'strict-dynamic'`, so that scripts loaded by a trusted script also run.

## Caching and page loads

Every click loads a full page unless your front end changes that. If you use output caching or the CDN in front of DXP, purge it after deploying. Do not write visitor-specific values into cached HTML.

## Check that it is live

Open the public address in a private window and search the source for the script. Then open the same page in edit mode and confirm that the script is **not** there.
