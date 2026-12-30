---
title: Shopify
summary: What Shopify is, how its storefront, checkout and apps fit together, and when to choose something else.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.shopify.com/pricing
    quotes:
      - "Shopify includes secure commerce hosting with your Shopify plan"
      - "Third-party transaction fees may apply when you use a third-party payment provider (instead of Shopify Payments)"
      - "Checkout customization Limited Limited Limited Full"
      - "Third-party transaction fees 2% 1% 0.6% 0.2%"
  - url: https://shopify.dev/docs/storefronts/themes/architecture
    quotes:
      - "A theme controls the organization, features, and style of a merchant's online store"
      - "You can implement theme features using Liquid, CSS, and JavaScript"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://shopify.dev/docs/apps/build/checkout/technologies
    quotes:
      - "Thank you and Order status extensions are available to all plans except Shopify Starter"
      - "Add custom UI or content to the checkout process and Order status page Shopify Plus"
  - url: https://posthog.com/docs/libraries/shopify
    quotes:
      - "Shopify's checkout flow doesn't allow arbitrary JavaScript to be run"
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "Securely access all surfaces, like storefront, checkout and post-purchase pages"
      - "Web pixels are loaded in a sandbox on a visitor's browser"
  - url: https://shopify.dev/docs/api/liquid
    quotes:
      - "It includes tags, filters, and objects that can be used to render objects specific to Shopify stores and storefront functionality"
  - url: https://shopify.dev/docs/api/usage/access-scopes
    quotes:
      - "Both cover orders created within the last 60 days. For older orders, add read_all_orders and follow the approval requirements for your app"
      - "Apps created in the Dev Dashboard under a merchant organization for use on stores in that organization don't need to request Shopify approval for read_all_orders"
  - url: https://help.shopify.com/en/manual/payments/manual-payments
    quotes:
      - "You aren't charged third-party transaction fees for manual payments"
      - "cash on delivery (COD)"
---

Shopify is a hosted online store. You pay a plan fee that includes the hosting,[^1] and you control the theme, the products and the apps.

It suits a business that sells products and does not want to run software. The price of that is control: some parts of the store are yours to change and some are not.

## How it fits together

| Part | What it does | What you can change |
|---|---|---|
| Storefront | Home, collection, product, cart and content pages | The whole [theme](doc:shopify/use/themes), made of [Liquid](doc:shopify/use/liquid), CSS and JavaScript[^2] |
| Checkout | Contact, shipping and payment steps | Limited on most plans. Your own content in these steps needs Plus[^4] |
| Thank you and order status pages | What the customer sees after paying | App extensions on every plan except Starter[^4] |
| Admin | Products, orders, customers, settings | [Roles](doc:shopify/admin/roles) decide who sees what |
| Apps | Extra features | [What an app can reach](doc:shopify/use/apps) depends on the access you approve |

That split explains most tracking trouble on Shopify. Checkout does not use the theme,[^3] so a script in the theme sees the storefront and nothing after it. Checkout does not run pasted JavaScript either, as PostHog's setup guide points out.[^5] A browser script that has to see a purchase must run as a [pixel](doc:shopify/setup/add-scripts), inside a sandbox that Shopify controls.[^6]

## Where to start when a sale goes missing

Pick one order and write down its order number, timestamp and currency. Follow that order through the systems that should have received it.

| What you found | What to check next |
|---|---|
| The order exists in Shopify but the pixel recorded nothing | Check the [checkout event](doc:shopify/reference/events) and [consent at the time of purchase](doc:shopify/setup/consent). |
| The event reached the pixel but never reached a tag | Inspect the [data layer inside the pixel](doc:shopify/with/google-tag-manager). |
| GA4 received the purchase but shows a different amount | [Reconcile items, discounts, shipping and tax](doc:shopify/with/google-analytics). |
| Meta received the sale but cannot match the product | Compare the [item identifier with the catalog](doc:shopify/with/meta-ads). |

## When not to use it

- **You need to change how checkout works.** Only Plus has full checkout customization.[^1] See [plans](doc:shopify/admin/plans) for its price.
- **You want to use your own payment provider without a surcharge.** Shopify lists third-party transaction fees from 2% on Basic to 0.2% on Plus.[^1] Manual payments such as cash on delivery are exempt.[^9] Count only sales subject to the fee when [comparing plans](doc:shopify/admin/plans).
- **Your software needs direct access to the database.** Other systems read and write store data through APIs with [rate limits](doc:shopify/reference/limits).
- **The site is mainly content.** You would pay for a shop you do not use. A content management system is the better start.

## Leaving

Plan the export of orders early. An app that reads orders through Shopify's API gets only the last 60 days unless it also has the `read_all_orders` scope. An app from another company needs Shopify's approval for that scope. An app you create in your own organization's Dev Dashboard does not.[^8]

The design does not move with you. Shopify's version of Liquid relies on tags, filters and objects made for Shopify stores,[^7] so the storefront has to be rebuilt on another platform.
