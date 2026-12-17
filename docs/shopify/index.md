---
title: Shopify
summary: What Shopify is, how its storefront, checkout and apps fit together, and when to choose something else.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.shopify.com/pricing
  - https://shopify.dev/docs/storefronts/themes/architecture
  - https://shopify.dev/docs/apps/build/checkout/technologies
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/overview
---

Shopify is a hosted online store. You pay a monthly fee, and Shopify runs the servers, the checkout, the payment forms and the admin. You never get access to the server or the database.

It suits a business that sells products and does not want to run software. The price of that is control: some parts of the store are yours to change and some are not.

## How it fits together

| Part | What it does | What you can change |
|---|---|---|
| Storefront | Home, collection, product, cart and content pages | Everything. It is a [theme](doc:shopify/use/themes) made of [Liquid](doc:shopify/use/liquid), CSS and JavaScript |
| Checkout | Contact, shipping and payment steps | Settings and branding. Adding content to these steps needs Plus. No one can paste JavaScript here |
| Thank you and order status pages | What the customer sees after paying | App extensions on every plan except Starter. Pasted scripts no longer run |
| Admin | Products, orders, customers, settings | [Roles](doc:shopify/admin/roles) decide who sees what |
| Apps | Extra features from other companies | [Installed from the admin](doc:shopify/use/apps); they can add code to the storefront and read store data |

That split explains most tracking trouble on Shopify. A script in the theme sees the storefront and nothing after it. Anything that has to see a purchase must run as a [pixel](doc:shopify/setup/add-scripts), inside a sandbox that Shopify controls.

## When not to use it

- **You need to change how checkout works.** Full checkout customization starts at the Plus price. See [plans](doc:shopify/admin/plans).
- **You need the server or the database.** There is no access to either, only APIs with [rate limits](doc:shopify/reference/limits).
- **You want to use your own payment provider without a surcharge.** Every plan adds a fee when you skip Shopify Payments.
- **The site is mainly content.** The blog and pages are basic compared with a content management system.

## Leaving

Products, customers and orders can be read out through the admin and the API. The theme cannot come with you: Shopify's Liquid depends on objects that only exist on Shopify, so the storefront has to be rebuilt.
