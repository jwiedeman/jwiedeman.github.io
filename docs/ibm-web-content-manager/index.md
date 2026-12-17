---
title: HCL Web Content Manager (formerly IBM)
summary: The content management part of HCL Digital Experience, a Java portal platform that IBM sold to HCL in 2019.
status: reviewed
checked: 2026-12-16
sources:
  - https://securitybrief.co.uk/story/hcl-technologies-closes-acquisition-of-ibm-products
  - https://help.hcl-software.com/digital-experience/8.5/overview/wcm.html
  - https://help.hcl-software.com/digital-experience/8.5/dev-theme/themeopt_simple_modules_head.html
  - https://help.hcl-software.com/mosaic/dx-docs/build_sites/themes_skins/customizing_theme/theme_templates/index.html
---

IBM Web Content Manager was sold with IBM WebSphere Portal. HCL closed its purchase of both in mid-2019 and now sells them as **HCL Digital Experience** (HCL DX). The product is the same line, so older IBM instructions often still apply, but support and updates come from HCL.

Version 9.5 is current. HCL marks 8.5 and 9.0 as end of support.

## Who uses it

It is found mostly in large organizations that run intranets, customer portals or account areas, where pages combine content with applications and depend on who is logged in. It needs portal administrators and Java skills. It is rarely a sensible choice for a new public marketing site.

## How pages are built

| Part | What it does |
|---|---|
| Portal | Holds the page tree, users and permissions |
| Theme | Draws the page frame, including the head |
| Theme modules and profiles | Decide which scripts and styles load on which page |
| Portlets | Applications placed on a page |
| Web Content Manager | Supplies articles and other content, shown through a portlet |

The important point for tracking is that content does not control the page. Site-wide scripts belong in the theme. See [add scripts and tags](doc:ibm-web-content-manager/setup/add-scripts).

## Things to plan for

- **Logged-in pages.** Addresses, titles and page text can contain personal data. Check what a tag collects before adding it to an account area.
- **Virtual portals.** One installation can host several portals with their own themes. Each needs the tag, and often its own account ID.
- **Page titles and addresses.** Portal addresses can be long and carry state, which splits one page into many rows in a report. Set up friendly URLs first, or send a clean page path yourself.
