---
title: Common problems
summary: Old content after publishing, forms that fail, code samples for the wrong version, missing roles and other faults particular to Optimizely CMS.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-13/docs/explore-caching-methods-in-optimizely-cms-13
    quotes:
      - 'Response caching can prevent content from updating instantly after publishing from CMS and cause differences among web instances of a load-balanced environment.'
      - 'CMS has no built-in output caching of HTML responses.'
  - url: https://docs.optimizely.com/dxp/docs/purging-cdn-cache
    quotes:
      - 'Enter the project details, and then select the Troubleshoot tab.'
      - 'In the CDN Cache area, you can choose the environment whose cache you want to clear.'
      - 'Click Purge cache.'
  - url: https://docs.optimizely.com/dxp/docs/configure-cache-headers
    quotes:
      - 'editors might get confused if they upload a new image with the same name and the cache still shows the old image'
      - 'then update the URL to include a version number that changes when new static files are uploaded'
  - url: https://support.optimizely.com/hc/en-us/articles/360002915411-The-required-anti-forgery-cookie-RequestVerificationToken-is-not-present
    quotes:
      - 'The required anti-forgery cookie "__RequestVerificationToken" is not present.'
      - 'If the [ContentOutputCache] attributes are set for pages that render forms, removing those allows the cookie to regenerate on page load and resolves the issue.'
      - '<%= Html.GenerateAntiForgeryToken(Model) %>'
  - url: https://world.optimizely.com/forum/developers-add-ons-forum/Forms/thread-container/2018/9/forms---sometimes-get-error-about-failed-to-validate-the-anti-forgery-token
    quotes:
      - 'If you load a cached version of the page, the form will not create the cookies required.'
  - url: https://docs.optimizely.com/cms-12/docs/breaking-changes-in-content-cloud-cms-12
    quotes:
      - 'this includes ending support for writing templates that use WebForms or having WebForms views in MVC'
  - url: https://docs.optimizely.com/cms-13/docs/content-management-and-repository-breaking-changes
    quotes:
      - 'Property FilteredItems was obsoleted.'
      - 'PageReference is obsolete throughout CMS 13. Replace all usages with ContentReference.'
  - url: https://docs.optimizely.com/cms-13/docs/framework-and-platform-breaking-changes
    quotes:
      - 'Service registration methods were moved from the namespace Microsoft.Extensions.DependencyInjection to EPiServer.DependencyInjection.'
  - url: https://docs.optimizely.com/cms-13/docs/episerver-forms-addon
    quotes:
      - 'Call services.AddForms() in Program.cs.'
      - 'The Forms.config XML file no longer exists.'
      - 'Optimizely Forms 6.0.0 does not work with Experience.'
  - url: https://docs.optimizely.com/cms-13/docs/on-page-editing-view
    quotes:
      - 'If you also want the On-page edit view, a developer must enable it in code.'
      - 'options.SectionsVisibility.OnPageEditing = true;'
      - 'Experiences use only Visual Builder.'
  - url: https://world.optimizely.com/forum/developer-forum/Problems-and-bugs/Thread-Container/2026/10/episerver.cloudplatform.cms-1.8.0-renders-the-application-insights-snippet-twice
    quotes:
      - 'gets the Application Insights browser snippet twice'
      - 'Telemetry is unaffected.'
      - 'I created a bug to address the issue, CMS-58486.'
      - 'the bug is specific to 1.8.0 on CMS 12'
  - url: https://docs.optimizely.com/cms-13/docs/configure-cdn
    quotes:
      - 'requests to the web server often come from an edge server, not from the actual client'
      - 'The default value is 1. Change this value when your deployment uses more than one CDN or proxy.'
      - '"IPAddressHeaderProxyCount":"2"'
  - url: https://docs.optimizely.com/cms-13/docs/audiences
    quotes:
      - 'Changing the name of an audience used for access rights breaks the access-rights settings for that audience.'
  - url: https://docs.optimizely.com/dxp/docs/warming-up-sites
    quotes:
      - 'Sites behind a login may experience a 403/400 error on deployments during warm up'
      - 'Removing the Everyone role from a root or home page may trigger authentication checks'
  - url: https://support.optimizely.com/hc/en-us/articles/33309043090189
    quotes:
      - 'EPiServer.CloudPlatform.Cms 1.9.0'
      - 'November 13-1.9.0 Enhancements Turned off browser Ajax (XMLHttpRequest) and Fetch request tracking in Application Insights by default.'
      - 'December 9-1.10.0 Enhancement Added an opt-in IP restriction for the CMS UI'
  - url: https://docs.optimizely.com/cms-12/docs/configuring-optimizely-forms
    quotes:
      - 'From version 5.4 onward, Optimizely Forms uses appsettings.json file to store its fundamental configuration.'
  - url: https://support.optimizely.com/hc/en-us/articles/44734633809037
    quotes:
      - 'options.OnPageEditing = true;'
  - url: https://world.optimizely.com/csclasslibraries/cms/EPiServer.Cms.Shell.UI.Configurations.CmsFeatureOptions?version=13
    quotes:
      - 'public SectionsVisibility SectionsVisibility { get; set; }'
order: 1
---

Tracking faults, slow pages and layout shift have their own pages: [events not firing](doc:optimizely-cms/troubleshoot/events-not-firing), [slow loading](doc:optimizely-cms/troubleshoot/slow-loading) and [layout shift](doc:optimizely-cms/troubleshoot/layout-shift). If an editor cannot see or change something, read [how access works](doc:optimizely-cms/admin/access-overview).

## Visitors see an old version

The CMS does not store finished HTML itself,[^1] so an old page comes from caching that your team switched on or from the CDN.

| Symptom | Likely cause | Fix |
|---|---|---|
| Old and new versions take turns as you reload | ASP.NET response caching. Each server keeps its own copy, and publishing does not clear it[^1] | Shorten the lifetime, or turn it off |
| Everyone gets the old page | The CDN's copy has not expired | Purge it, as below |
| A replaced image or PDF does not change | The file name is the same, so the cached copy still counts[^3] | Upload it under a new name, or purge |
| The new design shows with old styles | The CSS address did not change[^3] | Put a version number in the address |

On DXP, open the project in the management portal, go to the **Troubleshoot** tab, choose the environment under **CDN Cache**, and click **Purge cache**.[^2] This does not clear visitors' browsers.

## Some form submissions fail

The log says `The required anti-forgery cookie "__RequestVerificationToken" is not present`, and the form works whenever you test it. The usual reason is that the page is cached. Visitors who get the cached copy never receive the cookie that the form checks for.[^5] Optimizely's support site gives the same answer: remove output caching from pages that show a form.[^4] Both sources describe versions before CMS 12. On newer versions, check for a `public` cache header on those pages, since a shared copy of the page should cause the same fault.

If every submission fails, and the site has its own version of the form's template, an upgrade of Forms may have left it behind. The template must print the anti-forgery token itself.[^4]

## A code sample does not work

Most samples online do not say which version they are for. Look for these signs:

| In the sample | Written for |
|---|---|
| `.aspx`, `.ascx` or Web Forms | CMS 11 or older. Version 12 cannot run it[^6] |
| `using Microsoft.Extensions.DependencyInjection` for CMS services | CMS 12. The methods moved to `EPiServer.DependencyInjection` in 13[^8] |
| `ContentArea.FilteredItems` or `PageReference` | CMS 12 or older. Obsolete in 13[^7] |
| `Forms.config` | Forms before 5.4, which moved the settings to `appsettings.json`.[^16] Forms 6, the version for CMS 13, no longer has the file, and you must call `services.AddForms()`[^9] |

## On-page editing is gone in CMS 13

It is off by default. A developer can bring it back with this setting in `Startup.cs`:[^10]

```csharp
using EPiServer.Cms.Shell.UI.Configurations;

services.Configure<CmsFeatureOptions>(options =>
{
    options.SectionsVisibility.OnPageEditing = true;
});
```

The CMS 13 release notes print `options.OnPageEditing = true` instead.[^17] The published class has no such property, only `SectionsVisibility`.[^18]

On-page editing returns for pages and shared blocks. The new content type called *experience* can be edited only in Visual Builder,[^10] and Forms 6.0.0 does not work inside experiences.[^9]

## Application Insights appears twice in the source

A developer reported in October 2026 that version 1.8.0 of `EPiServer.CloudPlatform.Cms` prints Microsoft's monitoring script twice on CMS 12 sites whose layout renders the `Header` area. By the reporter's tests the second copy does nothing and the data stays correct, so there is no need to roll back. Optimizely has logged it as bug CMS-58486.[^11] The notes for 1.9.0 (November 13) and 1.10.0 (December 9) do not mention a fix.[^15] Do not remove the `Header` area to get rid of it, because add-ons need it.

## Location-based content is wrong

Behind a CDN, the server sees the CDN's address instead of the visitor's. If you put a second CDN or firewall in front of the site, tell the CMS how many there are. The default is 1:[^12]

```json
{
  "EPiServer": {
    "Cms": {
      "ClientGeolocation": {
        "IPAddressHeader": "X-Forwarded-For",
        "IPAddressHeaderProxyCount": "2"
      }
    }
  }
}
```

## A restricted page changed after someone renamed an audience

Access rights that use an audience break when the audience gets a new name.[^13] Set them again on every page that used it.

## Deployment fails at warm-up on a site behind a login

DXP opens the site without logging in and gets a 403 or 400 error. Removing **Everyone** from the root or home page can set this off.[^14] To keep a site private before launch, ask Optimizely support how to restrict the environment instead of changing page rights.
