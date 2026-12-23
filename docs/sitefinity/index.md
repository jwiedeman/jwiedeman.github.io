---
title: Sitefinity
summary: Commercial .NET content management system from Progress Software, with three supported ways to build the public site.
status: proven
checked: 2026-12-22
recheck: 2027-04-01
sources:
  - url: https://en.wikipedia.org/wiki/Telerik
    quotes:
      - 'The acquisition was completed on December 2, 2014.'
      - 'Sitefinity: A web content management system (CMS)'
  - url: https://www.progress.com/documentation/sitefinity-cms/system-requirements
    quotes:
      - '.NET Framework 4.8 on supported Windows versions.'
      - 'Internet Information Services 10+'
      - 'If you develop using Sitefinity ASP.NET Core Renderer, you must have installed .NET SDK 10.0.'
      - 'you must have installed Node.js 22.12 or a newer LTS version.'
  - url: https://www.progress.com/documentation/sitefinity-cms/license-information
    quotes:
      - 'Sitefinity Cloud license is a subscription license, while Sitefinity CMS is perpetual.'
      - 'The maximum number of concurrent backend (content creators, editors, administrators, etc.) users permitted by your license type'
      - 'The maximum number of published pages permitted by your license type'
      - 'The maximum number of published content items that are permitted by your license type'
  - url: https://www.progress.com/documentation/sitefinity-cms/architecture-renderer
    quotes:
      - 'Tier 3 hosts the decoupled Renderer (ASP.NET Core or Next.js) that renders the frontend'
      - 'Tier 2 hosts both the backend administration and the frontend page rendering'
      - 'also serves as a proxy and forwards all other requests to Sitefinity CMS.'
      - 'The Renderer application is hosted on your public domain and this becomes the single point of access for all users.'
  - url: https://www.progress.com/documentation/sitefinity-cms/upgrade-paths-recommendations
    quotes:
      - 'The recommended alternative options are ASP.NET Core and Next.js.'
      - 'You can still run the MVC pages, templates, and widgets, however we recommend modernizing them'
      - 'Support for Web Forms capabilities in Sitefinity CMS frontend was discontinued in version 14.1.'
      - 'Web Forms capabilities are no longer eligible for support, feature development, or bug fixes, including security updates.'
  - url: https://www.progress.com/documentation/sitefinity-cms/migrate-from-mvc-to-next-js
    quotes:
      - 'together with Sitefinity CMS rendering (running Web Forms or MVC)'
      - 'Rendering ASP.NET Core or Next.js widgets in MVC or Web Forms pages or vice versa is not possible.'
      - 'If you want to handle legacy MVC and Web Forms pages with Next.js, their URLs must be explicitly specified'
      - 'by modifying the environmental variable SF_WHITELISTED_PATHS'
  - url: https://www.progress.com/support/sitefinity-lifecycle-policy
    quotes:
      - 'Sitefinity 15.0-15.3 retirement moved to April 1, 2027 (previously November 1, 2026).'
      - 'new functionality, improvements and fixes are delivered incrementally through successive product updates on top of 15.4 LTS version rather than new official releases.'
      - 'Releases and versions not included in the table below should be considered retired.'
      - 'No earlier than Jan 2030'
      - 'Sitefinity 14.4 LTS March 2023 March 2025 April 2026 April 2027'
      - 'Progress may at its discretion define an additional "official release" or an LTS release in the future'
      - 'updates may introduce changes to existing behavior when necessary'
  - url: https://www.progress.com/documentation/sitefinity-cms/sitefinity-insight
    quotes:
      - 'track user behavior on your site, visualize data in meaningful reports, and profile your audience'
  - url: https://raw.githubusercontent.com/Sitefinity/nextjs-samples/main/src/starter-template/src/proxy.ts
    quotes:
      - '(e.g. legacy MVC/WebForms pages), so we ask the CMS and let it decide'
---

Sitefinity is made by Progress Software. It came from Telerik, which Progress bought in December 2014, according to Wikipedia.[^1] The CMS needs Windows, IIS and .NET Framework 4.8, even if the public site is built with something newer.[^2]

You can host it yourself on a perpetual license, or subscribe to Sitefinity Cloud. Licenses cap the number of concurrent backend users, published pages and published content items, so check those numbers as well as the price.[^3]

## Find out how the site is built first

Most instructions apply to only one of these. Ask a developer which one renders your pages before you follow a guide.

| Front end | Where pages are rendered | State |
|---|---|---|
| ASP.NET Core renderer | A separate application in front of the CMS[^4] | Recommended by Progress[^5] |
| Next.js renderer | A separate application in front of the CMS[^4] | Recommended by Progress[^5] |
| MVC | Inside the CMS[^4] | Still works; Progress advises moving off it[^5] |
| Web Forms | Inside the CMS[^6] | Unsupported since 14.1, with no security fixes[^5] |

One site can mix them. The renderer answers on the public domain and passes any page it cannot build back to the CMS.[^4] On Next.js, Progress's documentation says you must list the addresses of MVC and Web Forms pages, for example in `SF_WHITELISTED_PATHS`.[^6] Its current starter template asks the CMS instead,[^9] so check which your project does.

Widgets do not cross over: an MVC widget cannot be placed on an ASP.NET Core or Next.js page, or the reverse.[^6]

The split matters for tags, speed and security, because each front end has its own [script setup and content policy](doc:sitefinity/setup/add-scripts) and its own [page cache](doc:sitefinity/troubleshoot/slow-loading).

## Which versions are supported

| Version | Retired from[^7] |
|---|---|
| 15.4 LTS (current) | January 2030 at the earliest |
| 15.0 to 15.3 | April 2027 |
| 14.4 LTS | April 2027 |
| Anything older | Already retired |

Since 15.4, Progress ships new features as product updates to that version instead of new numbered releases, though it may still define one.[^7] An update can change existing behavior,[^7] so read its release notes.

## When to choose something else

- You have no .NET skills in-house or under contract. Even a Next.js site still has the .NET CMS behind it.
- You run one small site. The license, Windows hosting and upgrades cost more than the site needs.

Sitefinity Insight, which tracks visitors and builds audience profiles, is a separate Progress product that connects to the CMS.[^8]
