---
title: Voog
summary: A hosted site builder with multilingual sites and a built-in store, and template access on higher plans.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.voog.com/pricing
  - https://www.voog.com/developers/markup
  - https://www.voog.com/developers/markup/objects/site
  - https://www.voog.com/integrations
  - https://www.voog.com/developers/scripting/ecommerce/checkout-flow-v2
---

Voog suits small businesses that need one site in several languages, with a shop if required. Designers can edit the templates on plans that include developer tools. There are few third-party add-ons, so check **Integrations** for the tools you need before choosing it.

## How pages are built

- **Layouts** are the page templates. Pages, blog lists, blog articles and products can each have their own.
- **Components** are pieces shared between layouts, such as the header.
- Both use **Liquid**: `{{ }}` prints a value and `{% %}` runs a tag.

Two tags matter for tracking. `{% site.stats_header %}` prints the header code from the site settings, and `{% site.analytics %}` prints the external tracking code. A custom layout without them shows neither. See [add scripts and tags](doc:voog/setup/add-scripts).

## Logged in or logged out

Voog prints tracking code only on the public view. While you are logged in, tags are missing from the page. This is the usual reason a new tag "does not work". Test in a private window.

## Store events

The store announces its steps as browser events, such as `voog:shoppingcart:addproduct`, `voog:shoppingcart:checkout` and `voog:checkout:show`. The integrations for analytics and ads do not use them. They report page views only, so purchases need a short script. See [Google Analytics](doc:voog/with/google-analytics), [Google Tag Manager](doc:voog/with/google-tag-manager) and [Meta Ads](doc:voog/with/meta-ads).

## Several languages

Each language has its own pages and addresses. The same product or article therefore appears as several rows in a report. To compare languages, add the page language to your analytics as a dimension.
