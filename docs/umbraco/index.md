---
title: Umbraco
summary: A free, open-source CMS built on .NET. A developer writes the templates, editors fill them in, and a new major version arrives every six months.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/LICENSE.md
    quotes:
      - 'The MIT License (MIT)'
  - url: https://umbraco.com/products/umbraco-cms/
    quotes:
      - 'Umbraco is built on ASP.NET Core and uses C#. It runs on Windows, macOS, or Linux and can be deployed on your own infrastructure or in the cloud.'
      - 'Umbraco Cloud is the managed hosting of Umbraco, with built-in tools for automated upgrades, deployments, CI/CD build pipelines, and team collaboration.'
  - url: https://umbraco.com/about-us/
    quotes:
      - 'Headquartered in Odense, Denmark'
      - 'Founded in 2003, Umbraco'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/templates
    quotes:
      - 'When tied to a Document Type, templates are used to render your Umbraco content on the frontend.'
      - 'Each Template is a cshtml file in the Views folder of your project directory.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/headless-and-apis/content-delivery-api
    quotes:
      - 'It allows you to retrieve your content items in a JSON format'
      - 'The Delivery API is an opt-in feature in Umbraco.'
      - 'all your published content will be made available to the public by default'
  - url: https://umbraco.com/products/knowledge-center/long-term-support-and-end-of-life/
    quotes:
      - 'Umbraco 19 Dec 10, 2026 STS Sep 10, 2027 Dec 10, 2027'
      - 'Umbraco 18 Jun 25, 2026 STS Mar 25, 2027 Jun 25, 2027'
      - 'Umbraco 17 Nov 27, 2025 LTS Nov 27, 2027 Nov 27, 2028'
      - 'Umbraco 13 Dec 14, 2023 LTS Dec 14, 2025 Dec 14, 2026'
      - 'By default, all new Umbraco Cloud projects are created using the latest LTS version of Umbraco CMS.'
      - 'Keep your Umbraco projects secure and compliant past the End-of-Life date with XLTS for Umbraco. Available for LTS versions'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/get-started/upgrading-and-migrating/version-specific
    quotes:
      - 'Umbraco 19 can only upgrade from Umbraco 16.4 or later'
      - 'Umbraco 19 runs on .NET 11.'
  - url: https://umbraco.com/pricing/
    quotes:
      - '€45 EUR/month'
      - 'Forms Builder'
      - 'Umbraco CMS Get all the core features Free'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/get-started/installation/requirements
    quotes:
      - 'Umbraco can be installed with a SQLite or SQL Server database'
---

Umbraco is an open-source CMS under the MIT license.[^1] It is an ASP.NET Core application written in C#, and it runs on Windows, macOS or Linux, on your own servers or in the cloud.[^2] It stores its content in SQL Server or SQLite.[^9] Umbraco the company is based in Odense, Denmark, and dates from 2003.[^3]

It suits teams that already have .NET developers. Choose something else if nobody on the project can edit and deploy code, because the design, and every new kind of page, is a code change.

## How it works

A developer defines **Document Types**, which are the kinds of page and the fields on each. A **template**, a Razor `.cshtml` file in the project's `Views` folder, turns a page of that type into HTML.[^4] Editors fill in the fields in the backoffice.

Tracking code therefore belongs in a template, not in a settings field. See [Add scripts and tags](doc:umbraco/setup/add-scripts).

Umbraco can also run headless. The Content Delivery API returns content as JSON for a separate front end. It is off until you enable it, and once on, **all published content is public by default**.[^5]

## Which version to use

| Version | Type | Released | Security fixes end |
|---|---|---|---|
| 19 | Standard | December 10, 2026 | December 10, 2027 |
| 18 | Standard | June 25, 2026 | June 25, 2027 |
| 17 | Long-term | November 27, 2025 | November 27, 2028 |
| 13 | Long-term | December 14, 2023 | December 14, 2026 |

These dates are Umbraco's own.[^6] Pick 17 for a new site unless you need something in 19: it outlives 19 by almost a year, and it is what new Umbraco Cloud projects get by default.[^6]

**Version 13 is now out of support.** Umbraco sells extended support for long-term versions.[^6] Otherwise move to 17. You cannot jump from 13 to 19, because 19 only upgrades sites on 16.4 or later.[^7] Version 19 also needs .NET 11 on the server.[^7]

## What it costs

The CMS is free. Umbraco Cloud, the company's managed hosting, starts at €45 a month and includes the forms builder.[^8] The larger cost is developer time, including an upgrade every few years.
