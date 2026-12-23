---
title: Spree Commerce
summary: An open-source commerce backend, headless since version 6, with a ready-made Next.js storefront.
status: proven
checked: 2026-12-22
sources:
  - url: https://spreecommerce.org/docs/developer/upgrades/spree-6-vs-older-versions
    quotes:
      - 'A monolithic, full-stack application'
      - 'Headless: an API backend, with every interface a client of its APIs'
      - 'Runs in Docker, from the official prebuilt image'
      - 'Older Spree was one application. The admin and the storefront were rendered by the same backend that held the business logic'
      - 'The last Spree 5 releases introduced early versions of the v3 APIs, the SDKs, the CLI and the React dashboard'
      - 'A TypeScript team can build on Spree without writing Ruby'
      - 'Ruby is still the tool for a change that has to happen inside Spree'
      - 'It adds modules such as multi-tenant SaaS and support with a service-level agreement.'
      - 'In Spree 5, a multi-vendor marketplace needed the Enterprise Edition. In Spree 6 it is part of the core.'
  - url: https://raw.githubusercontent.com/spree/spree/main/LICENSE
    quotes:
      - 'BSD 3-Clause License'
      - 'Copyright (c) 2007-2015, Spree Commerce Inc.'
      - 'Copyright (c) 2024-present, Vendo Sp. z o.o., Vendo Connect Inc.'
  - url: https://spreecommerce.org/docs/changelog
    quotes:
      - 'Spree 6.0 is now stable.'
      - 'October 27, 2026'
  - url: https://spreecommerce.org/docs/developer/upgrades/5.6-to-6.0
    quotes:
      - 'are not part of Spree 6.0. Remove both and add'
  - url: https://spreecommerce.org/docs/developer/deployment/usage-data
    quotes:
      - 'It does include your storefront’s address, so it identifies the store; you can turn it off with one environment variable.'
      - 'at most once a day'
      - 'Stops the daily request entirely.'
      - 'or its tool calls keep failing, Spree sends a short report to'
      - 'and DO_NOT_TRACK=1 stop them too'
      - 'Stops the usage data. The daily check still runs, but sends only version, so the update notice keeps working.'
---

Spree is a commerce backend under the BSD 3-Clause license. Its copyright notice goes back to 2007 and names Vendo from 2024.[^2]

Version 6 changed what Spree is. It became stable on October 27, 2026,[^3] so check the version before you follow any guide:[^1]

| | Spree 4 and 5 | Spree 6 |
|---|---|---|
| Shape | One full-stack Ruby application | An API backend that runs in Docker |
| Storefront | Rendered by the backend | A separate Next.js application, or anything that uses the Store API |
| Admin | Rendered by the backend | A separate React dashboard |
| API | v2 | v3 (Store, Admin and Seller APIs) |

Late Spree 5 releases sit in between: they already had early versions of the v3 APIs and the React dashboard.[^1] The Rails admin and Rails storefront are not part of Spree 6 at all, and the upgrade guide tells you to remove both gems.[^4] Advice to edit a Rails layout, override a view or install a storefront gem therefore belongs to a Spree 5 project.

## Who it suits

It suits teams with developers who want to own their storefront code, or to run a marketplace, wholesale and retail on one backend. A TypeScript team can build on it without writing Ruby. Ruby is still needed for changes inside the backend, such as blocking an operation or adding a checkout requirement.[^1] A merchant without developers is better served by a hosted store.

Marketplace features needed the Enterprise Edition in Spree 5 and are in the open-source core in version 6. Enterprise still exists for multi-tenant hosting and for support with a service-level agreement.[^1]

## What it sends home

When an admin opens the dashboard, Spree checks for a newer release at most once a day and sends usage data with the request. That data includes your storefront's address, so it identifies the store. Set `SPREE_TELEMETRY_DISABLED=1` to stop the usage data and keep the update notice, or `SPREE_UPDATE_CHECK_DISABLED=1` to stop the request altogether.

If AI assistants use the store's MCP server, Spree also sends a short report when their tool calls keep failing or an assistant reports a problem. `SPREE_TELEMETRY_DISABLED=1` stops those too.[^5]

## Tracking

The Next.js storefront already produces ecommerce events. See [Google Tag Manager on Spree](doc:spree-commerce/with/google-tag-manager) to turn them on, and [add scripts and tags](doc:spree-commerce/setup/add-scripts) for everything else.
