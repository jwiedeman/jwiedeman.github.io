---
title: Sitefinity
summary: Commercial .NET content management system for mid-sized and large organizations.
status: imported
---

Sitefinity is made by Progress Software, which acquired its original developer, Telerik, in 2014. It is licensed, not open source. You can host it yourself or use Sitefinity Cloud.

## How it works

- **Pages** are made of widgets placed on page templates by editors.
- **Content modules** hold news, blogs, events and custom types. A module builder lets staff define new types without code.
- **Rendering.** Three approaches are in use: the older MVC framework inside the CMS, a separate ASP.NET Core renderer, and a Next.js renderer. Widgets, templates and instructions are different for each, so find out which one a site uses before following a guide.
- **Multisite.** One installation can run many sites, with content shared or separate.
- **Output cache.** Finished pages are cached on the server. Personalized pages are cached once per audience segment.
- **Web security module.** Sends strict security headers by default, which affects every outside script, font and image.
- **Sitefinity Insight.** A separate product that records visitor behavior and feeds personalization.

## Who it suits

Organizations with .NET developers, several sites, approval workflows and a budget for licenses.

## When to choose something else

- You have no .NET skills in-house or under contract.
- You run one small site. The license and upgrades cost more than the site needs.
- You want freely available plugins. The choice is far smaller than for WordPress or Drupal.

## Common faults

| Symptom | Usual cause |
|---|---|
| Outside script, font or image does not load | Its domain is not in **[[fact:sitefinity#trusted_sources_path]]** |
| A change does not show to visitors | Output cache has not expired, or the page was saved but not published |
| Widget missing from the toolbox | It was written for a different rendering approach |
