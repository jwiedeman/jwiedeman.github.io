---
title: Shopware
summary: Open-source ecommerce platform from Germany, built on PHP and Symfony and sold in free self-hosted and paid editions.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/docs/blob/main/concepts/framework/architecture/index.md
    quotes:
      - 'Shopware follows a modular, API-first architecture built on top of Symfony'
      - 'the management interface used by merchants and operators to configure, manage, and operate the platform.'
  - url: https://github.com/shopware/docs/blob/main/concepts/commerce/catalog/sales-channels.md
    quotes:
      - 'Each channel carries defaults for language, currency, taxes, payment/shipping, domains, and navigation entry points so one Shopware instance can serve multiple “stores” without duplicating data.'
      - 'Channel type: Storefront, headless Store API, product feed, or custom type.'
      - 'storefront theme config for Storefront channels'
  - url: https://github.com/shopware/docs/blob/main/concepts/framework/architecture/storefront-concept.md
    quotes:
      - 'The Storefront component uses Twig as the templating engine and SASS for styling purposes.'
      - 'In the traditional server-side rendered Twig storefront, the Store API is not called directly by the browser.'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/index.md
    quotes:
      - '**Plugins**: full system access (self-hosted only)'
      - 'Plugins (including theme plugins) cannot run in Cloud.'
      - 'In cloud environments, storefront themes are delivered via apps.'
      - 'based on an HTTP API and run externally'
  - url: https://github.com/shopware/docs/blob/main/concepts/framework/flow-concept.md
    quotes:
      - 'you can build workflows to automate tasks tailored to your business needs without programming knowledge.'
  - url: https://github.com/shopware/docs/blob/main/concepts/api/store-api.md
    quotes:
      - 'It enables headless frontends (such as SPAs or native apps) to consume Shopware functionality via JSON over HTTP.'
  - url: https://www.shopware.com/en/pricing/
    quotes:
      - 'open-source core has no license fee. You arrange hosting, implementation and maintenance, which may involve additional costs.'
      - 'generate more than €1 million in gross merchandise value over the preceding 365 days, you need a paid plan to retain access. You can continue using the Community Edition software independently.'
      - 'From € 600 /month'
      - 'From € 2,400 /month'
      - 'B2B components such as quotes and purchasing approvals'
      - 'Customer-specific pricing Multi-location inventory Digital Sales Rooms'
      - 'Product customization options Returns management'
      - 'Direct support from Shopware'
      - 'Advanced product search'
      - 'The pricing for our plans is based on your gross merchandise value (GMV) and further individual factors.'
  - url: https://developer.shopware.com/release-notes/
    quotes:
      - 'As an example, 6.5.0.0 is a major release.'
      - 'Once a year.'
      - 'Every first Monday of the month.'
      - 'your system will always automatically run on the latest version of Shopware.'
      - 'introducing substantial changes that may demand significant effort'
      - 'With Shopware PaaS, also hosted by Shopware, you are in charge of updating the system.'
  - url: https://shopware.com/en/news/fair-usage-policy-community-edition/
    quotes:
      - 'licensed under the permissive MIT License'
      - 'GMV reporting is mandatory for all Community Edition users.'
      - 'users can manually calculate and submit their GMV via a form, which must be done at least once per year'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/DependencyInjection/services.php
    quotes:
      - "$parameters->set('shopware_http_cache_enabled_default', 1);"
---

Shopware 6 is an online store platform built on Symfony.[^1] The Community Edition is open source under the MIT License.[^9] It has no license fee, but you arrange and pay for hosting and maintenance.[^7] Paid plans add features and support.

## How it works

- **Sales channels.** One installation can run several shops, each with its own domains, language, currency, payment methods and theme.[^2] Some settings, including [analytics](doc:shopware/with/google-analytics), must be repeated per channel.
- **Storefront.** The default shop front, made of Twig templates and rendered on the server.[^3] Each step to another page is a normal page load.
- **Administration.** A separate interface for staff.[^1]
- **Extensions.** Plugins run inside Shopware with full access, and only in self-hosted shops. Apps run outside it, work through an API and are the only kind the cloud version accepts. A cloud theme has to be an app too.[^4]
- **Flow Builder.** Automates tasks, such as what happens after an order, without programming.[^5]
- **Headless option.** A custom front end can use the Store API.[^6] Nothing in the default storefront's templates applies there, including its analytics.

Pages are served from an HTTP cache by default,[^10] so values printed in a template can be shown to many visitors.

## Editions

Paid prices exclude VAT and depend partly on your sales volume. Each edition includes everything in the one above it.[^7]

| Edition | Price | Adds |
|---|---|---|
| Community Edition | Free | The core shop |
| Rise | From €600 a month | Returns management, product customization, direct support |
| Evolve | From €2,400 a month | B2B quotes and approvals, advanced search |
| Beyond | Custom | Customer-specific prices, stock in several locations, Digital Sales Rooms |

**The free edition has a limit that is easy to miss.** If your shops sell more than €1 million in 365 days, you need a paid plan to keep access to the Shopware Account and the extension store. The software itself keeps working without one.[^7] Below that limit you still have to report your sales to Shopware, through an extension or by form at least once a year.[^9]

## Versions and hosting

The second number is the major release, so 6.7 is one. Shopware's policy is one major release a year, which can demand real work from extension and theme developers, and a minor one every month.[^8]

The cloud version (SaaS) is updated for you. On Shopware's PaaS and on your own hosting, updating is your job.[^8]

## Who it suits

Shops that want control over the code, or sell in several countries or under several brands from one system. Choose something else if you have no developer and need more than an existing theme and store extensions offer. A fully hosted builder is also quicker for a small shop.
