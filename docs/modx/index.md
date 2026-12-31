---
title: 'MODX'
summary: 'MODX is a free, self-hosted PHP content management system for developers who want full control of the HTML. How pages are built, and which versions are safe.'
status: proven
checked: 2026-12-30
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/what-is-modx.md
    quotes:
      - 'MODX does not generate one single line of HTML - it leaves the front-end design up to you.'
      - 'They usually contain the footer and header for a page.'
      - 'Custom properties and sets. Internationalization support. Package distribution built-in'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/faqs-and-troubleshooting.md
    quotes:
      - 'the CMS documented here; current releases are **3.x**'
      - 'a separate, older **1.x** product line, not covered by these 3.x docs. Migrating from it is a project; there is no one-click upgrade path.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/index.md
    quotes:
      - 'Defines a static chunk of code to be rendered.'
      - 'Defines a PHP snippet of code to be executed.'
      - 'Output the value of a template variable.'
      - 'Defines a placeholder specifically for values defined in system settings.'
      - 'Any tag can be called uncached by inserting an exclamation point immediately after the opening double-bracket'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/server-requirements.md
    quotes:
      - 'MODX is written in PHP, typically uses a MySQL database, and needs a webserver like Apache or nginx to serve web requests.'
      - 'The minimum was raised to **PHP 8.1 in MODX 3.2**'
      - 'which is often only done for `mysql`, making that your best bet.'
  - url: https://community.modx.com/t/security-release-modx-revolution-3-2-5-and-2-8-10/9410
    quotes:
      - '2.8.10 fixes three of the issues. Five others also affect 2.x in some form but are not fixed there'
      - 'MODX 3 sites: Upgrade to 3.2.5.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/SECURITY.md
    quotes:
      - 'Critical vulnerabilities only'
      - 'MODX is not responsible for security issues in packages distributed through the MODX Extras repository'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/upgrading-to-3.0/index.md
    quotes:
      - 'Setup only upgrades from **MODX 2.6.0 or later**.'
      - 'the core folder must now always be located in the project root, and can no longer be renamed'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/composer.json
    quotes:
      - '"license": "GPL-2.0+"'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/contexts.md
    quotes:
      - 'Contexts allow MODX configuration settings to be overridden, extended, isolated, or shared across domains, sub-domains, sub-sites, multi-sites'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/plugins.md
    quotes:
      - 'Plugins are PHP that runs at a system event rather than on page view.'
---

MODX is a free, open-source content management system in PHP that you host yourself.[^4][^8] It generates no HTML of its own,[^1] so a developer writes every line of the page and editors fill in the content. There is no front-end theme to start from. The database is usually MySQL.[^4]

Choose it when a developer builds the site and wants full control of the markup, with editors who only fill in fields. Choose something else if nobody on the project writes HTML, or if you want to pick a finished theme.

## How a page is built

A page is called a resource. Each one uses a template, and the template pulls in the other parts through tags:[^3]

| Tag | What it prints |
|---|---|
| `[[*pagetitle]]` | A field of the current page |
| `[[*myField]]` | A template variable, which is a custom field |
| `[[$header]]` | A chunk: a reusable piece of HTML |
| `[[mySnippet]]` | The result of a snippet, which is PHP |
| `[[++site_name]]` | A system setting |

An exclamation mark after the opening brackets, as in `[[!mySnippet]]`, runs the tag on every request and keeps it out of the cache.[^3] Much of what goes wrong on a MODX site, from stale values to slow pages, comes down to that one character.

Plugins are PHP too, but they run on an event, such as a page about to be sent, and not where a tag stands.[^10] [Add scripts and tags](doc:modx/setup/add-scripts) uses both methods. Data that does not fit pages can go in [custom tables with an xPDO schema](doc:modx/setup/custom-tables). One installation can run several sites or languages through contexts, each with its own settings.[^9]

Add-ons are called Extras. Many support only MySQL, which makes it the safe choice of database.[^4]

## Versions still in use

| Line | State |
|---|---|
| Revolution 3 | Current.[^2] Version 3.2 and later need PHP [[fact:modx#min_php]][^4] |
| Revolution 2 | Fixes for critical security faults only[^6] |
| Evolution 1 | A separate, older product with no one-click path to Revolution[^2] |

"Critical only" has a real cost. The security release of December 17, 2026 published nine advisories. Version 3.2.5 has all the fixes. Version 2.8.10 fixes three, and five more affect the 2.x line and stay open.[^5] A site on 2.x should have a date for moving to 3.

The upgrade to 3 starts from 2.6.0 or later, and the `core` folder can no longer be moved out of the site root or renamed.[^7] Check each Extra and any custom PHP first, because that is where the work is. The MODX security policy does not cover third-party Extras,[^6] so an old one that nobody maintains is your risk. [Common problems](doc:modx/troubleshoot/common-problems#security-holes-to-close-first) lists the critical ones announced in late 2026.
