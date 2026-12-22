---
title: Optimizely CMS
summary: An enterprise content management system for .NET teams, known as Episerver until 2021. Developers define the content types and templates in code, and editors fill them in.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.optimizely.com/company/press/episerver-reintroduces-itself-as-optimizely
    quotes:
      - 'today announced it has rebranded to Optimizely'
      - 'NEW YORK, January 27, 2021'
  - url: https://www.optimizely.com/company/press/episerver-completes-acquisition-of-optimizely
    quotes:
      - 'NEW YORK, October 21, 2020'
      - 'announced today that it has completed its acquisition of Optimizely, the leader in experimentation and optimization'
      - 'platform continues to support customers as a standalone solution'
  - url: https://docs.optimizely.com/cms-12/release-notes/cms-version-support-policy
    quotes:
      - 'The currently maintained versions are CMS 13 and CMS 12.'
      - 'No new functionality will be built for earlier major versions.'
      - 'Optimizely does not provide ongoing bug monitoring, bug fixes, security monitoring, or patch releases for older major versions (CMS 11 and earlier), except in cases involving severe security vulnerabilities'
      - 'Optimizely does not enforce end-of-life through forced upgrades'
  - url: https://docs.developers.optimizely.com/content-management-system/v13.0.0-CMS/docs/faqs-for-cms-13
    quotes:
      - 'CMS 13 reached general availability on March 31, 2026.'
      - 'CMS 13 requires .NET 10.'
      - 'CMS 12 will not officially support .NET 10.'
      - 'CMS 13 is the PaaS version of Optimizely''s CMS.'
      - 'The SaaS model does not allow custom code running in the process.'
      - 'MVC remains fully supported in CMS 13.'
      - 'The CMS can run without Graph, but key capabilities are unavailable, and functionality is significantly limited.'
      - 'Search & Navigation is not supported in CMS 13.'
      - 'Opti ID is required to unlock AI capabilities'
      - 'Opti ID is only available in DXP (not on-prem or self-hosted Azure).'
  - url: https://docs.optimizely.com/cms-12/docs/system-requirements-for-optimizely
    quotes:
      - 'CMS 12 runs on Microsoft ASP.NET Core with .NET 8 or .NET 10.'
      - 'Microsoft ends support for .NET 8 on November 10, 2026.'
      - 'For .NET 10 projects, use EPiServer.CMS.Core 12.24.0 or later and EPiServer.CMS.UI 12.34.5 or later.'
  - url: https://docs.optimizely.com/cms-12/docs/breaking-changes-in-content-cloud-cms-12
    quotes:
      - 'Version 12 targets ASP.NET Core so breaking changes between ASP.NET and .NET Framework 4.x to ASP.NET Core apply to CMS projects also.'
      - 'ending support for writing templates that use WebForms'
  - url: https://docs.optimizely.com/cms-saas/docs/host-a-front-end-with-optimizely
    quotes:
      - 'Optimizely CMS (SaaS) is a headless system, so you must develop and host the frontend application separately.'
  - url: https://docs.optimizely.com/cms-13/docs/render-content
    quotes:
      - 'rendering is based on controllers and views or Razor pages'
      - 'Display options - Controls the content layout, such as in a content area.'
      - 'public class TeaserBlock: BlockData {'
  - url: https://docs.optimizely.com/cms-13/docs/audiences
    quotes:
      - 'An audience (formerly called a visitor group) consists of one or more personalization criteria.'
      - 'Audiences do not work on headless sites'
  - url: https://support.optimizely.com/hc/en-us/articles/44734633809037
    quotes:
      - 'Visual Builder replaces on-page edit as the default editing experience'
  - url: https://github.com/episerver/content-templates/blob/main/README.md
    quotes:
      - 'dotnet new -i EPiServer.Templates'
      - 'dotnet new epi-alloy-mvc'
  - url: https://docs.optimizely.com/cms-12/docs/content-types
    quotes:
      - 'Page types and block types contain the properties where editors enter information'
      - 'You can define page or block types in code or from the admin view.'
      - 'Although you can create page types in the admin view, you should create them from code.'
---

Optimizely CMS is the former Episerver CMS. Episerver bought the testing company Optimizely in October 2020[^2] and took its name in January 2021.[^1] Many package names still start with `EPiServer`,[^5] and older guides use the old name for the same product. Optimizely's A/B testing tool is a different product, which works without this CMS.[^2]

It suits companies that have .NET developers. Without them it is a poor choice, because content types and templates are normally written in code,[^12] and changing them usually means a deployment.

## Which version you have

| Version | Runs on | State in December 2026 |
|---|---|---|
| CMS 13 | .NET 10[^4] | Current, released March 31, 2026.[^4] Gets the new features[^3] |
| CMS 12 | .NET 8 or .NET 10[^5] | Maintained, but no new features[^3] |
| CMS 11 and earlier | The older .NET Framework[^6] | No routine bug or security fixes, only severe security holes[^3] |
| CMS (SaaS) | Optimizely's own hosting | Headless. You build and host the front end separately[^7] |

Optimizely does not switch old versions off,[^3] so sites on CMS 11 will stay around for years. Two things matter when you plan:

- Microsoft ended support for .NET 8 on November 10, 2026.[^5] A CMS 12 site still on it needs to move to .NET 10. That does not require CMS 13, but use at least version 12.24.0 of `EPiServer.CMS.Core` and 12.34.5 of `EPiServer.CMS.UI`.[^5] Optimizely's FAQ from the CMS 13 launch still says that CMS 12 will not support .NET 10.[^4] The system requirements are the current answer.
- Code from CMS 11 guides often fails on 12, because the move to ASP.NET Core dropped Web Forms and more.[^6]

CMS 13 changes more than its number suggests. It no longer supports Search & Navigation, the older search product. Much of what is new depends on Optimizely Graph, a cloud service: the CMS runs without it, but with a lot missing. Opti ID, Optimizely's own login, is needed for the AI tools and is available only on Optimizely's hosting, not on your own servers.[^4]

## How a page is built

This applies to CMS 12 and 13 when the .NET application draws the pages, the usual setup:

- **Content types** are normally C# classes, though they can also be made in the settings. Optimizely advises code for page types. Their properties are the fields that editors fill in.[^12]
- **Razor views** turn them into HTML.[^8] A shared layout wraps the page, and that is where [scripts go](doc:optimizely-cms/setup/add-scripts).
- **Blocks** are smaller pieces that editors place in **content areas**. Display options control how wide or prominent each one is.[^8]
- **Audiences**, called visitor groups in older versions, show different content to different visitors. They do not work on headless sites.[^9]

In CMS 13 editors work in Visual Builder, which replaced editing directly on the page as the default.[^10]

To see a working example, create Optimizely's Alloy demo site.[^11] Several pages here refer to its code.

```bash
dotnet new -i EPiServer.Templates
dotnet new epi-alloy-mvc
```

## PaaS or SaaS

CMS 13 is what Optimizely calls PaaS: you control the application and can run your own code in it. CMS 12 works the same way. CMS (SaaS) does not let your code run inside the CMS.[^4] Advice about Razor views, NuGet add-ons and `Startup.cs`, which is most of this guide, does not apply to it. Tags, page speed and layout are the job of whatever front end you build.
