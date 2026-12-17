---
title: Shopware
summary: Open-source ecommerce platform from Germany, built on PHP and Symfony and sold in free self-hosted and paid editions.
status: imported
---

Shopware 6 is an online store platform used mostly in German-speaking Europe. It covers retail and business-to-business selling. The Community Edition is free to host yourself; paid plans add features, support and a cloud option.

## How it works

- **Sales channels.** One installation can run several storefronts, each with its own domain, language, theme and settings. Many settings, including analytics, must be repeated per channel.
- **Storefront.** The default shop front, made of Twig templates with some JavaScript. Pages load normally, not as a single-page app.
- **Administration.** A separate browser app for staff.
- **Extensions.** Plugins are PHP and run inside Shopware, so they need a self-hosted shop. Apps connect from outside and also work in the cloud.
- **Flow Builder.** Runs actions when something happens, such as an order being placed.
- **Headless option.** A custom front end can use the Store API. Nothing about the default storefront, including its analytics, applies there.

Pages are served from an HTTP cache, so values printed in a template are shared by all visitors.

## Who it suits

Mid-sized stores that want control over the code, sell in several countries from one system, or need European tax and privacy handling built in.

## When to choose something else

- You have no developer. Themes and plugins need one.
- You want a small store online this week. A hosted builder is quicker and cheaper.

## Common faults after adding code

| Symptom | Usual cause |
|---|---|
| Template change does nothing | Cache not cleared, or the file uses `extends` where `sw_extends` is needed |
| Change shows in one shop only | The theme is assigned per sales channel |
| Shop scripts stop working | A template block was replaced without `{{ parent() }}` |
| JavaScript plugin never starts | Storefront not rebuilt with `bin/build-storefront.sh`, or its selector matches nothing |
