---
title: Plans and prices
summary: US prices, fees and the differences between plans that change what you can do, not only what you pay.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.shopify.com/pricing
    quotes:
      - "Pay monthly $39 USD/mo $105 USD/mo $399 USD/mo Starts at $2,300 USD/mo"
      - "Pay yearly $29 USD/mo $79 USD/mo $299 USD/mo"
      - "Online standard card rates 2.9% + 30¢ 2.7% + 30¢ 2.5% + 30¢ 2.25% + 30¢"
      - "Third-party transaction fees 2% 1% 0.6% 0.2%"
      - "Additional staff accounts 5 15 Unlimited"
      - "Inventory locations 10 10 10 200"
      - "Checkout customization Limited Limited Limited Full"
      - "Build custom apps using Shopify APIs Limited data access Full data access Full data access Full data access"
      - "After your trial, most plans start at just $1 per month for the first 3 months"
      - "Agentic $0/mo For selling in AI channels"
      - "POS Pro $89/mo per location $89/mo per location $89/mo per location Includes 20 locations"
      - "Earn 1% back on all sales as subscription credits (0.5% on non-Shopify Payments)"
      - "Invite third-party collaborators"
      - "pricing and payment options can differ depending on where your business is based"
  - url: https://shopify.dev/docs/apps/build/checkout/technologies
    quotes:
      - "Thank you and Order status extensions are available to all plans except Shopify Starter"
      - "Web pixel extensions Track customer behavior All plans except Shopify Starter"
      - "Add custom UI or content to the checkout process and Order status page Shopify Plus"
  - url: https://shopify.dev/docs/storefronts/themes/tools/collaborator-accounts
    quotes:
      - "it doesn't count toward the store's staff limit"
order: 1
---

US prices on December 22, 2026.[^1] Prices and payment options differ by country.

| | Basic | Grow | Advanced | Plus |
|---|---|---|---|---|
| Per month, paid monthly | $39 | $105 | $399 | From $2,300 |
| Per month, paid yearly | $29 | $79 | $299 | Not listed |
| Online card rate (Shopify Payments) | 2.9% + 30¢ | 2.7% + 30¢ | 2.5% + 30¢ | From 2.25% + 30¢ |
| Fee when you use another payment provider | 2% | 1% | 0.6% | 0.2% |
| Staff accounts besides the owner | [[fact:shopify#users_basic]] | [[fact:shopify#users_grow]] | [[fact:shopify#users_advanced]] | [[fact:shopify#users_plus]] |
| Inventory locations | 10 | 10 | 10 | 200 |
| Checkout customization | Limited | Limited | Limited | Full |
| Data that your own custom apps can read | Limited | Full | Full | Full |

Most plans cost $1 a month for the first three months. Shopify also returns part of your sales as credit against the subscription on Basic, Grow and Advanced: 1% with Shopify Payments and 0.5% without, up to a cap. POS Pro, for physical shops, costs $89 a month for each location. Plus includes 20 locations. The **Agentic** plan has no monthly fee and is only for selling through AI channels.[^1]

## What decides it

**You need a second person in the admin.** That means Grow. The pricing page lists no staff accounts for Basic.[^1] Agencies and freelancers can still get in with a [collaborator account](doc:shopify/admin/collaborators), which does not count toward the staff limit.[^3]

**Card fees.** The lower rate pays for Grow once online card sales pass roughly $33,000 a month: 0.2% of that is $66, the gap between the two monthly prices. The step to Advanced is $294, so it needs about $147,000. These sums leave out the subscription credit.

**You cannot use Shopify Payments.** Then the fee for other providers decides, and it moves the break-even point a long way down. Grow saves 1% of sales compared with Basic, so it pays for itself from about $6,600 a month. Advanced saves another 0.4%, which takes about $73,500.

**You want to connect your own software.** On Basic, custom apps get limited data access.[^1] Check that a planned integration works there before you build it.

**You want to change checkout.** Your own content in the contact, shipping and payment steps needs Plus. The thank you and order status pages do not.[^2]

**Tracking.** This is not a reason to upgrade. App pixels, which see checkout and purchases, work on every plan except Starter.[^2]
