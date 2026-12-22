---
title: commercetools
summary: commercetools is a commerce platform made of APIs, with no storefront of its own.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.commercetools.com/offering/composable-commerce
    quotes:
      - 'a comprehensive suite of REST APIs as well as a GraphQL API'
      - 'offer business user tooling like the Merchant Center, customer experiences like Checkout'
      - 'commercetools offers unified commerce solutions for B2B, B2C, and B2X business models.'
  - url: https://docs.commercetools.com/merchant-center/getting-started/explore-merchant-center
    quotes:
      - 'The Merchant Center is a customizable web interface designed to streamline your daily operations in managing a Project.'
      - 'a set of tools to manage your Products, Product Types, Discounts, Orders, Categories, Customers, and other entities'
  - url: https://docs.commercetools.com/frontend-development/architecture-and-stack
    quotes:
      - 'Frontend Add-On'
      - 'It uses Next.js to serve a Progressive Web App (PWA) optimized for performance and mobile-first.'
  - url: https://docs.commercetools.com/checkout/overview
    quotes:
      - 'The Checkout Browser SDK lets you embed the checkout UI into your storefront.'
      - 'keep an existing checkout flow but accept payments using the Checkout payment functionality'
  - url: https://docs.commercetools.com/api/projects/subscriptions
    quotes:
      - 'Subscriptions send notifications to a message queue of your choice when a resource is modified.'
  - url: https://docs.commercetools.com/api/projects/api-extensions
    quotes:
      - 'An API Extension is called after the processing of a create or update request of an API call, but before the result is persisted.'
      - 'If it fails or takes a second longer to return a result, the whole API call fails or takes a second longer.'
  - url: https://docs.commercetools.com/api/general-concepts
    quotes:
      - 'These Regions are completely isolated from each other, and no data is transferred between them.'
      - 'A Project is the top-level container for your commercetools data and configuration.'
  - url: https://docs.commercetools.com/merchant-center/organizations-teams-projects
    quotes:
      - 'All new Projects have a 60-day trial period and are not in production.'
      - 'you can neither obtain API tokens for the Project nor make API calls'
      - 'You cannot change the Project key.'
  - url: https://commercetools.com/blog/migrating-to-commercetools-timeline-cost-replatform
    quotes:
      - 'The average commercetools implementation takes 7.3 months (November 2026), down from 12 months a year earlier.'
      - 'Order-based pricing rather than GMV-based pricing, with commercial packages tailored to business requirements.'
  - url: https://docs.commercetools.com/offering/compatibility
    quotes:
      - 'The APIs are versionless, removing the need for version upgrades.'
      - 'These changes will not break existing solutions but might require adjustments.'
  - url: https://docs.commercetools.com/offering/order-form-definitions
    quotes:
      - 'regardless of any further change of the status or event (for example, before any cancellations or returns)'
      - 'Orders can be placed by a Customer or imported; for example, in the case of historical orders.'
---

commercetools sells the back end of a shop as REST and GraphQL APIs.[^1] You build or buy the storefront separately. Staff manage products, discounts, orders and customers in a web admin called the **Merchant Center**.[^2]

## The parts

| Part | What it does | Do you need it? |
|---|---|---|
| Commerce APIs | Hold products, prices, carts, orders and customers | Yes |
| Merchant Center | Admin for staff. It manages the Project's data, not shop pages. | Yes |
| commercetools Frontend | The vendor's own storefront framework, built on Next.js and sold as an add-on [^3] | No. Any front end can call the APIs. |
| commercetools Checkout | A ready-made checkout, or only its payment step, embedded in your storefront [^4] | No. You can build your own on the APIs. |
| Subscriptions | Send a notification to a message queue you own when something changes [^5] | For back-end integrations |
| API Extensions | Call your code during an API request that creates or updates something. A slow or failing extension slows or fails the request. [^6] | For custom rules |

A **Project** is the container for data and settings. It lives in one region, and regions share no data with each other.[^7] The project key cannot be changed later, so choose it with care.[^8]

## Where tracking goes

The Merchant Center does not render your shop, so it is not the place for tags. Page tags go in the storefront code, and server-side events come from Subscriptions. [Add scripts and tags](doc:commercetools/setup/add-scripts) covers both, including commercetools Checkout and how to read prices.

## Cost and time

A new Project is a 60-day trial. If it is not activated by then, the data stays but API calls stop, and a storefront built on it stops with them.[^8] Paid plans are priced by orders rather than by sales value, in packages agreed with the vendor.[^9] An order still counts if it is canceled later, and imported orders count too, so ask about the price before you load years of order history.[^11]

commercetools itself puts the average implementation at 7.3 months, as of November 2026.[^9] Add the storefront to your long-term costs too: your team maintains it. The APIs have no versions to upgrade, though commercetools says some changes may need adjustments on your side.[^10]

## When to choose something else

It suits sellers with their own developers and needs that a standard shop cannot meet, such as several brands, B2B accounts or unusual pricing. For an ordinary web shop, a complete platform such as [Shopify](doc:shopify) or [BigCommerce](doc:bigcommerce) gets you a storefront, checkout and tag settings without a development project.
