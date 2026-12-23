---
title: Ibexa DXP
summary: A content management platform on the PHP framework Symfony, with a product catalog and optional commerce. Version 6, out since December 2026, is called Cohesivo.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/ibexa_products/cohesivo/
    quotes:
      - 'Cohesivo is a content management system (CMS) that combines content management with tools that put your customers first.'
      - 'any developer familiar with Symfony or simply PHP may learn how to use available extension points'
      - 'Your developers build the front end on your own stack and get content through the REST API or MCP.'
      - 'you get the same product and code base as in PaaS, but it runs entirely on your own infrastructure'
      - 'Ibexa runs the infrastructure in cooperation with Upsun'
      - 'To start using Cohesivo, you need a subscription.'
      - 'Multilingual, multichannel, and extensible'
      - 'build pages and forms, and target content to specific audiences'
  - url: https://doc.ibexa.co/en/6.0/release_notes/cohesivo_v6.0/
    quotes:
      - '2026-12-16 Notable changes'
      - 'Cohesivo replaces the Ibexa DXP editions with a single product.'
      - 'It includes all the features of the former Headless and Experience editions'
      - 'which you install on top of Cohesivo'
      - 'The product catalog, corporate accounts, and Customer Portal remain part of Cohesivo.'
      - "There's no separate open-source edition anymore."
  - url: https://en.wikipedia.org/wiki/Ibexa_DXP
    quotes:
      - 'which is the successor to eZ Publish, an Open Source CMS in development since 1999'
      - 'The initial version of Ibexa DXP, then known as eZ Platform, was released on December 15, 2015.'
      - 'eZ Platform dropped all the legacy code from the software'
  - url: https://www.mynewsdesk.com/qntm-group/pressreleases/qntm-acquires-saas-company-ibexa-3144276
    quotes:
      - '22 November 2021'
      - 'today announced the acquisition of the majority in Norway-based Ibexa'
  - url: https://doc.ibexa.co/en/6.0/release_notes/cohesivo_v6.0_deprecations/
    quotes:
      - 'there are no plans for a large-scale renaming of Ibexa to Cohesivo in the code, database, or other parts of the product'
      - 'package is discontinued and'
  - url: https://doc.ibexa.co/en/6.0/resources/new_in_doc/
    quotes:
      - 'Ibexa DXP 3.3 has reached End of Life (EOL) on 30 June 2026.'
  - url: https://doc.ibexa.co/en/6.0/multisite/siteaccess/siteaccess/
    quotes:
      - 'A SiteAccess is a set of configuration settings that the application uses when you access the site through a specific address.'
  - url: https://doc.ibexa.co/en/6.0/content_management/locations/
    quotes:
      - 'A content item can have more than one location.'
      - 'one of these places is always the main location'
  - url: https://doc.ibexa.co/en/6.0/templating/design_engine/design_engine/
    quotes:
      - 'You can set up different designs per SiteAccess or SiteAccess group.'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/http_cache/
    quotes:
      - 'to make Varnish and Fastly act as the view cache for the system'
  - url: https://doc.ibexa.co/en/saas/ibexa_products/cohesivo_saas_guide/
    quotes:
      - 'Cohesivo SaaS is headless-only'
      - "There's no PHP to write, no Composer packages to install"
  - url: https://doc.ibexa.co/en/6.0/release_notes/ibexa_dxp_v4.0_deprecations/
    quotes:
      - 'The following Twig functions and filter have been renamed'
      - 'REST API route prefix has changed from /api/ezp/v2/ to /api/ibexa/v2/.'
  - url: https://doc.ibexa.co/en/6.0/release_notes/ibexa_dxp_v3.2/
    quotes:
      - 'Release date: October 23, 2020'
  - url: https://symfony.com/blog/symfony-5-4-lts-will-receive-security-fixes-until-february-2029-thanks-to-ibexa
    quotes:
      - 'Ibexa has announced that security updates for its platform will continue until February 2029.'
  - url: https://www.ibexa.co/blog/continuous-innovation-how-ibexa-dxp-s-lifecycle-enhances-feature-delivery
    quotes:
      - 'Starting from v5 LTS, we are changing this approach to provide three years of support (with End of Maintenance and End of Life on the same date)'
  - url: https://kommunikasjon.ntb.no/pressemelding/17884209/ez-systems-announces-company-name-change-to-ibexa?publisherId=90063
    quotes:
      - '27.4.2020 08:00:00 CEST'
      - 'From today, the organization will be known as Ibexa'
---

Ibexa DXP is a content management system built on the PHP framework Symfony.[^1] One installation can run several sites and languages, with a page builder, a product catalog and customer accounts for business buyers.[^1][^2] Changing how a site looks or works means writing PHP and Twig, so it needs Symfony developers. For a simple website, choose something lighter.

## One product, four names

| Name | From |
|---|---|
| eZ Publish | In development since 1999[^3] |
| eZ Platform | December 15, 2015, with the old code dropped[^3] |
| Ibexa DXP | October 23, 2020, from version 3.2[^13] |
| Cohesivo | December 16, 2026, from version 6.0[^2] |

The dates for the first two names come from Wikipedia. The company, formerly eZ Systems, took the name Ibexa on April 27, 2020.[^16] QNTM Group bought a majority of the company in November 2021.[^4]

The new name is mostly on the outside. Ibexa has no plans for a large-scale rename in the code or database,[^5] so expect `ibexa_` functions, `ibexa/` packages and `ibexa.yaml` in a Cohesivo project. Names starting with `ez_`, or REST addresses under `/api/ezp/v2/`, date from before version 4.[^12] A tutorial that uses them is out of date.

These pages follow the version 6 documentation. Menus in versions 4.6 and 5.0 can differ.

## What changed in version 6

The Headless, Experience and Commerce editions are gone. Everything in the first two is now one product. Cart, checkout, orders and the storefront moved to the Commerce SDK, a separate package installed on top. There is no separate open-source edition any more.[^2]

The older Personalization service is discontinued in favor of a connector to Raptor.[^5]

## How long versions are supported

Version 3.3 reached its end of life on June 30, 2026.[^6] Version 4.6 gets security updates until February 2029.[^14] From version 5 on, Ibexa promises three years for each long-term release, with fixes and security updates ending on the same day.[^15]

## Three ways to run it

| | Who runs the servers | Who builds the site |
|---|---|---|
| SaaS | Ibexa | You, as a separate front end fed by the REST API or MCP |
| Ibexa Cloud (PaaS) | Ibexa with Upsun | You, with the full code base |
| On-premises | You | You, with the full code base |

All three need a paid subscription.[^1] SaaS is headless only, with no PHP and no templates to edit,[^11] so the template instructions in these pages do not apply to it.

## The parts to know

- **Content item and location.** The item is the content. A location is its place in the tree. An item can have several locations, one of which is the main one.[^8] The same article can therefore appear at more than one address.
- **SiteAccess.** A set of settings chosen by the address a visitor opens.[^7] Each site or language usually has its own, and each can use its own design.[^9]
- **HTTP cache.** A proxy such as Varnish or Fastly keeps finished pages.[^10] Many faults that look like template or tracking errors are old or shared copies. See [common problems](doc:ibexa-dxp/troubleshoot/common-problems).
