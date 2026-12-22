---
title: Common problems
summary: Blocked scripts and images, changes that do not appear, missing widgets, trial messages, and tracking parameters a page ignores.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/predefined-security-policies-and-http-response-headers
    quotes:
      - 'it blocks almost each external resource from loading and this may prevent pages to use external CSS, fonts, images, scripts, etc.'
      - 'The access to the configuration of the header is restricted only to the administrator of the site.'
  - url: https://www.progress.com/documentation/sitefinity-cms/disable-output-cache-for-backend-users
    quotes:
      - 'Logged in users with Administrators role have output cache disabled.'
      - 'From the treeview select Pages'
      - 'locate the Disable output cache for dropdown'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-output-cache
    quotes:
      - 'The Renderer is set to cache everything with 60 seconds absolute expiration.'
      - 'the CDN may re-cache stale content from the renderer before the renderer has processed its own webhook'
      - 'For longer cache durations, the renderer must receive invalidation notifications from Sitefinity'
      - 'When true, adds sf-cache-status: HIT or MISS to responses. Useful for diagnostics; disable in production.'
      - 'Prefer Method B or C over Method A.'
  - url: https://www.progress.com/documentation/sitefinity-cms/next.js-configure-cache
    quotes:
      - 'The Sitefinity settings for caching per page is not respected. This is a next.js limitation.'
  - url: https://www.progress.com/documentation/sitefinity-cms/cloud/platform-overview/performance
    quotes:
      - 'Sets a minimum CDN cache duration of 2 hours.'
      - 'Sets a minimum CDN cache duration of 15 minutes.'
      - 'Page requests made by users authenticated in the Sitefinity administrative backend always bypass the CDN cache.'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-cache-variation-by-query-string
    quotes:
      - 'By default, the Sitefinity CMS output cache does not vary by query string parameters.'
      - 'using the varyByParams output cache header'
      - 'automatically registers output cache variations for the query string parameters passed as arguments to QueryStringGet'
  - url: https://www.progress.com/documentation/sitefinity-cms/migrate-from-mvc-to-asp.net-core
    quotes:
      - 'rendering ASP.NET Core widgets in MVC based pages or vice versa is not possible'
  - url: https://www.progress.com/documentation/sitefinity-cms/register-new-widgets-in-sitefinity-cms-toolbox-mvc
    quotes:
      - 'you must register them in the Sitefinity CMS toolbox. You do this by decorating the widget controller class with the ControllerToolboxItem attribute.'
      - 'The unique name of a Sitefinity module that has to be explicitly activated, so that you can see the widget in the toolbox.'
  - url: https://www.progress.com/documentation/sitefinity-cms/troubleshooting-licenses-and-domains
    quotes:
      - "you may get a message on your site’s frontend that you are running a trial version of Sitefinity"
      - 'To make sure the license is activated or updated on all nodes'
      - 'you register the domains on both sides of the reverse proxy'
      - 'navigate to Administration » Version & Licensing. At the bottom, under Domains'
      - 'Navigate to the ~/App_Data/Sitefinity folder.'
  - url: https://www.progress.com/documentation/sitefinity-cms/set-up-asp.net-core-renderer
    quotes:
      - 'Your Sitefinity license must include both your Renderer application domain (the frontend) and your Sitefinity CMS domain (the backend).'
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-error-logging-with-elmah
    quotes:
      - 'You can view the logging information in folderApp_Data/Sitefinity/Logs.'
      - 'each web server logs in its own directory'
  - url: https://www.progress.com/documentation/sitefinity-cms/troubleshooting
    quotes:
      - 'you can look in the Application Event Log (IIS)'
      - 'Alternatively, you can add a file system logger to catch the logs.'
  - url: https://www.progress.com/documentation/sitefinity-cms/connect-to-sitefinity-insight
    quotes:
      - 'These servers were decommissioned starting January 31, 2024. To avoid disruption in connectivity of your servers, you must generate new Sitefinity Insight access keys.'
      - 'By default, no Sitefinity CMS site in multisite environment is tracked.'
order: 1
---

| Symptom | First thing to check |
|---|---|
| An outside script, font, image or video does not load | [The content policy](#outside-resources-are-blocked) |
| Visitors see an old version of a page | [The page cache](#a-change-does-not-show) |
| `utm_` or other URL parameters are ignored by a widget | [Cache variation](#url-parameters-are-ignored) |
| A widget is missing from the toolbox | [The front end it was built for](#a-widget-is-missing) |
| The site shows a trial message | [Licensed domains](#a-trial-message-appears) |
| Sitefinity Insight shows no data | [The site selection and access key](#insight-shows-no-data) |

## Outside resources are blocked

Sitefinity's default security policy blocks almost everything from other domains.[^1] The browser console names the blocked address and the rule. An administrator then allows the domain under the matching type. There are three separate policies, one per front end: see [where to allow a domain](doc:sitefinity/setup/add-scripts#2-allow-its-domain).

## A change does not show

Administrators skip the output cache while signed in,[^2] so the page can look right to you and old to everyone else. Test in a private window. To give other editors the same view, change **Disable output cache for** at **Administration → Settings → Advanced → Pages** to **BackendUsers**.[^2]

If the page is published and still old for visitors, the cause depends on the front end:

- **ASP.NET Core renderer.** It keeps its own copy for 60 seconds by default, so wait a minute. If someone raised that, the CMS must notify the renderer when content changes.[^3] With a CDN in front and the webhook method, the CDN can pick up the old page again. Progress recommends the direct purge or shared Redis methods instead.[^3]
- **Next.js renderer.** It ignores the cache setting on the page in Sitefinity. Caching is set in the Next.js code.[^4]
- **Sitefinity Cloud.** The CDN keeps permanent redirects for at least two hours and "not found" responses for at least 15 minutes.[^5] A new page can look missing if someone visited its address too early. Signed-in back-end users bypass the CDN,[^5] so again they do not see the problem.

On an ASP.NET Core renderer, a developer can turn on `EnableOutputCacheStatusHeader` to add `sf-cache-status: HIT` or `MISS` to each response. Progress says to disable it in production,[^3] so turn it off when you are done.

## URL parameters are ignored

By default the CMS output cache serves one copy of a page whatever the query string says.[^6] A widget that reads `?color=red` on the server shows whatever the first visitor got. A developer can list the parameter in the cache profile's `varyByParams`, or read it with Sitefinity's `QueryStringGet` method, which registers it automatically.[^6]

Browser-side tags are not affected, because they read the address in the visitor's browser. Do not set `varyByParams` to `*` to "fix" campaign tracking: every tagged link would then get its own cached copy.

## A widget is missing

A widget works only on pages of the front end it was written for.[^7] If an MVC widget is missing even on MVC pages, its code may lack the `ControllerToolboxItem` attribute, or be tied to a module that is switched off.[^8]

## A trial message appears

Sitefinity shows a trial message to visitors when the domain does not match the license.[^9] Compare the address with the list at **Administration → Version & Licensing**, under **Domains**.[^9] Then check two common gaps:

- **Several servers.** Each one needs the license file in `App_Data/Sitefinity`. If the message comes and goes, one server is missing it.[^9]
- **A proxy or renderer in front.** The license must include both the public domain and the one the CMS runs on.[^9][^10]

## Insight shows no data

On an installation with several sites, no site is tracked until you select it. If a connection made years ago has stopped, generate a new access key: the old `dec.sitefinity.com` servers were shut down from January 31, 2024.[^13]

## Where the logs are

The CMS writes to `App_Data/Sitefinity/Logs`, separately on each server.[^11] For an ASP.NET Core renderer on Windows, look in the Application event log instead, or ask a developer to add a file logger.[^12]
