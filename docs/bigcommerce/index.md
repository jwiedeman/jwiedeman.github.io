---
title: BigCommerce
summary: A hosted ecommerce platform with theme-based storefronts, a Next.js storefront called Catalyst and APIs for custom front ends.
status: imported
---

BigCommerce hosts the catalog, cart, checkout and orders, so there are no servers to run. Its parent company took the name Commerce.com in July 2025. The product is still called BigCommerce.

## Storefront types

Find out which one a store uses before changing anything, because scripts and tracking differ.

| Storefront | How it works | Scripts |
|---|---|---|
| Stencil theme | Handlebars templates rendered by BigCommerce | Script Manager |
| Catalyst | A Next.js app built by BigCommerce | Script Manager for most pages, or code |
| Other headless | Your own front end on the BigCommerce APIs | Your own code |

Blueprint, the old theme engine, cannot run Script Manager scripts at all.

[Add scripts and tags](doc:bigcommerce/setup/add-scripts) covers Script Manager, its limits and checkout.

## Store data for tracking

The built-in analytics connections read from BigCommerce's own data layer, known as BODL. It covers product views, cart changes, checkout steps and orders on storefronts that use the standard checkout. Connect a tool under **[[fact:bigcommerce#data_solutions_path]]** before you build events by hand. A second, hand-made set counts each action twice.

For orders that never pass through the browser, such as phone orders and refunds, use a webhook. BigCommerce sends only the order ID. Your server then requests the order from the API.

## When to choose something else

- You need to change how checkout itself works and do not want to maintain a custom one. The standard checkout accepts scripts and settings, not free editing.
- You want to run and modify the server code. That needs a self-hosted platform such as [Magento](doc:magento).
