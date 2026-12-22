---
title: BigCommerce
summary: A hosted ecommerce platform with theme-based storefronts, a Next.js storefront called Catalyst and APIs for custom front ends.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.bigcommerce.com/press/releases/pr-commerce-launch-press-release-2025/
    quotes:
      - 'it has officially changed its corporate name to Commerce.com, Inc.'
      - 'The individual BigCommerce, Feedonomics and Makeswift brands will continue to exist'
      - 'a leading open SaaS ecommerce platform for B2C and B2B businesses'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/scripts
    quotes:
      - 'On Stencil, you can specify whether scripts are added to the header object'
      - 'older stores may use our legacy theme engine, Blueprint, which does not support rendering scripts inserted using the Scripts API or the Script manager'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/stencil/getting-started/about-stencil
    quotes:
      - 'Explore Stencil, BigCommerce''s theme engine, covering Cornerstone, Stencil CLI, Handlebars, SCSS, and Front Matter.'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/overview
    quotes:
      - 'fully customizable headless ecommerce storefront framework, built with Next.js and the GraphQL Storefront API'
      - 'you can host your storefront directly on BigCommerce with Storefront Hosting'
      - 'Catalyst uses an optimized one-page redirected checkout on our hosted SaaS environment'
  - url: https://docs.bigcommerce.com/developer/docs/storefront/catalyst/guides/manually-installing-scripts
    quotes:
      - 'You can add third-party scripts, such as analytics, marketing tags, and widgets, to your Catalyst storefront in two ways'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Blueprint-Themes
    quotes:
      - 'Blueprint is the legacy theme platform available to stores created before November 2016'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/platform-solutions/analytics-with-bodl
    quotes:
      - 'is a JavaScript object that simplifies sending data from BigCommerce-hosted storefronts to third-party analytics providers'
      - 'The Big Open Data Layer (shortened as BODL'
      - 'Start checkout'
      - 'Purchase order'
  - url: https://docs.bigcommerce.com/developer/docs/integrations/webhooks/overview
    quotes:
      - 'the data object for store/order/statusUpdated contains only the order id'
      - 'endpoint to obtain full order details'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Optimized-Single-Page-Checkout
    quotes:
      - 'Stencil themes allow for minor style customizations to be made to the Optimized One-Page Checkout.'
      - 'custom checkouts no longer receive automatic updates such as new features, bug fixes, and security updates'
---

BigCommerce is a hosted platform, so there are no servers to run. Its parent company took the name Commerce.com in July 2025. The product is still called BigCommerce.[^1]

## Storefront types

Find out which one a store uses before changing anything, because scripts and tracking differ.

| Storefront | How it works | Scripts |
|---|---|---|
| Stencil theme | Handlebars templates rendered by BigCommerce [^3] | Script Manager [^2] |
| Catalyst | A Next.js app, hosted by BigCommerce or elsewhere, that sends shoppers to BigCommerce's checkout [^4] | Script Manager for most pages, or code [^5] |
| Other headless | Your own front end on the BigCommerce APIs | Your own code |

Older stores may still run Blueprint, the legacy theme engine that only stores created before November 2016 can use.[^6] It cannot run Script Manager scripts at all.[^2]

[Add scripts and tags](doc:bigcommerce/setup/add-scripts) covers Script Manager, its limits and checkout.

## Store data for tracking

BigCommerce has its own data layer, the Big Open Data Layer or BODL. It covers searches, product and category views, cart changes, checkout steps and orders.[^7] Connect a tool under **[[fact:bigcommerce#data_solutions_path]]** before you build events by hand. A second, hand-made set counts each action twice.

For orders that never pass through the browser, such as phone orders, use a webhook. The order status webhook carries only the order ID, and your server then requests the order from the API.[^8]

## When to choose something else

- You need to change how checkout itself works and do not want to maintain a custom one. The standard checkout allows minor styling, and a custom checkout stops receiving BigCommerce's fixes and security updates.[^9]
- You want to run and modify the server code. That needs a self-hosted platform such as [Magento](doc:magento).
