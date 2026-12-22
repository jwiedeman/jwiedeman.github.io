---
title: CS-Cart
summary: Licensed PHP store software for your own server, sold as Store Builder for one seller and Multi-Vendor for marketplaces.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/developer_guide/core/scalability.html
    quotes:
      - "CS-Cart is a monolithic PHP application."
      - "extensibility through modules, hooks, controllers, templates, and service classes"
      - "CS-Cart does not perform automatic configuration or orchestration of distributed infrastructure."
  - url: https://www.practicalecommerce.com/Cart-of-the-Week-CS-Cart
    quotes:
      - "The first version was released in 2005"
  - url: https://docs.cs-cart.com/latest/user_guide/cs-cart_product_list/products.html
    quotes:
      - "CS-Cart Multi-Vendor Standard subscription 1-year subscription for CS-Cart Multivendor Standard, includes 365 days of Customer Care Standard, 1 month of free hosting and CDN from Scalesta $725 per year"
      - "$1,449 per year"
      - "$3,599 per year"
      - "Lifetime license, includes 90 days of Customer Care Plus and 1 year of free updates, 1 month of free hosting and CDN from Scalesta $3,590 one-time payment"
      - "Lifetime license, includes 180 days of Customer Care Ultimate, 1 year access to mobile application code, 1 year of free updates"
      - "Lifetime license, includes 12 months of Customer Care Ultimate, 5 years access to updates"
      - "$19,990 one-time payment"
      - "Lifetime license, includes 30 days of Customer Care Standard and 1 year of free updates, 1 month of free hosting and CDN from Scalesta $1,490 one-time payment"
      - "Lifetime license, includes 60 days of Customer Care Standard and 1 year of free updates, 1 month of free hosting and CDN from Scalesta $3,590 one-time payment"
      - "Lifetime license, includes 6 months of Customer Care Ultimate and 5 years of free update, 1 month of free hosting and CDN from Scalesta $7,990 one-time payment"
  - url: https://docs.cs-cart.com/latest/user_guide/users/vendors/workflow.html
    quotes:
      - "By default, all the money from orders in Multi-Vendor goes to the marketplace owner."
      - "The order is then automatically split into multiple orders"
      - "A commission from every order of a vendor who uses the plan."
      - "the transfer itself isn't performed through Multi-Vendor"
      - "These payment methods automatically distribute money from orders between the marketplace and the vendors"
      - "all vendors whose products are being bought in one order must be able to receive payments via the chosen payment method"
  - url: https://docs.cs-cart.com/latest/user_guide/users/vendors/index.html
    quotes:
      - "Every vendor has its own administration area"
  - url: https://docs.cs-cart.com/latest/designer_guide/templates.html
    quotes:
      - "CS-Cart uses the Smarty 4 template engine."
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/layouts/layout_pages/layout_page_attributes.html
    quotes:
      - "[controller_name].[mode_name]"
      - "index.php?dispatch=checkout.cart points to the cart contents page"
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/layouts/blocks/index.html
    quotes:
      - "Just everything that can appear on the storefront is created using blocks."
  - url: https://docs.cs-cart.com/latest/history/4191.html
    quotes:
      - "It is the default theme and will eventually become the main one."
  - url: https://docs.cs-cart.com/latest/install/system_requirements.html
    quotes:
      - "PHP version 7.4.0 or higher."
      - "PHP 8.4 and 8.5 are supported starting with CS-Cart/Multi-Vendor 4.22.1."
      - "Use a virtual or dedicated private server instead of a shared hosting"
  - url: https://docs.cs-cart.com/latest/history/index.html
    quotes:
      - "4.22.1 (November 17, 2026)"
  - url: https://docs.cs-cart.com/latest/user_guide/stores/index.html
    quotes:
      - "Store Builder Ultimate and Multi-Vendor Ultimate allow you to manage multiple storefronts with one administration panel."
---

CS-Cart is store software written in PHP that you install on a server you control.[^1] The first version came out in 2005.[^2] There are two products: **Store Builder**, for one seller, and **Multi-Vendor**, for a marketplace.

Multi-Vendor is the main reason to choose it. Each vendor gets its own admin area.[^5] By default, a cart with several vendors' products is paid once and then split into one order per vendor. Vendor plans can charge a commission on every order. Paying the vendors is the part to look at closely: all the money goes to the marketplace owner, who sends it on outside the software. Built-in add-ons for PayPal and Stripe Connect can divide it at payment, but only if every vendor in the order can receive money that way.[^4]

For an ordinary store, a hosted platform is less work. Here the server, the caching and the upgrades are your job.

## How it is built

- **Templates** are Smarty files.[^6] Since version 4.19.1 the default theme is Nova.[^9]
- **Blocks** make up everything on the storefront,[^8] and are arranged on layout pages.
- **`dispatch`** names the controller and mode behind a page, such as `checkout.cart`.[^7] Layout pages and add-ons use it to decide where they apply.
- **Add-ons** change behavior through hooks,[^1] so you can customize without editing the core. [Add scripts and tags](doc:cs-cart/setup/add-scripts) uses the same method.

The current release is 4.22.1, from November 17, 2026.[^11] CS-Cart needs PHP 7.4 or newer, and PHP 8.4 and 8.5 work from 4.22.1. The makers recommend a virtual or dedicated server over shared hosting.[^10]

## What it costs

These are the list prices in CS-Cart's documentation.[^3] Hosting and paid add-ons come on top.

| Edition | Price | Updates included |
|---|---|---|
| Store Builder Plus | $1,490 once | 1 year |
| Store Builder Ultimate | $3,590 once | 1 year |
| Store Builder Unlim | $7,990 once | 5 years |
| Multi-Vendor Standard | $725 a year | |
| Multi-Vendor Plus | $1,449 a year, or $3,590 once | 1 year with the one-time license |
| Multi-Vendor Ultimate | $3,599 a year, or $7,990 once | 1 year with the one-time license |
| Multi-Vendor Unlim | $19,990 once | 5 years |

"Lifetime" covers the license, not the updates.[^3] Budget for more update time as well.

Two features depend on the edition. Running several storefronts from one admin panel is documented for the Ultimate editions.[^12] Full-page caching has its own limit, described under [slow loading](doc:cs-cart/troubleshoot/slow-loading#cache-whole-pages).
