---
title: Plans and prices
summary: Compare Shopify's US plan prices, staff limits and checkout features. Calculate when a lower transaction rate could cover a higher subscription.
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
| Standard online card rate (Shopify Payments) | 2.9% + 30¢ | 2.7% + 30¢ | 2.5% + 30¢ | From 2.25% + 30¢ |
| Fee when you use another payment provider | 2% | 1% | 0.6% | 0.2% |
| Staff accounts besides the owner | [[fact:shopify#users_basic]] | [[fact:shopify#users_grow]] | [[fact:shopify#users_advanced]] | [[fact:shopify#users_plus]] |
| Inventory locations | 10 | 10 | 10 | 200 |
| Checkout customization | Limited | Limited | Limited | Full |
| Data that your own custom apps can read | Limited | Full | Full | Full |

Most plans cost $1 a month for the first three months. Shopify also returns part of your sales as credit against the subscription on Basic, Grow and Advanced: 1% with Shopify Payments and 0.5% without, up to a cap. POS Pro, for physical shops, costs $89 a month for each location. Plus includes 20 locations. The **Agentic** plan has no monthly fee and is only for selling through AI channels.[^1]

## What decides it

**You need a second person in the admin.** That means Grow. The pricing page lists no staff accounts for Basic.[^1] Agencies and freelancers can still get in with a [collaborator account](doc:shopify/admin/collaborators), which does not count toward the staff limit.[^3]

**Payment fees.** Use the rates that apply to the store's actual transactions. The [break-even examples](#compare-payment-fees) below separate standard online cards from sales subject to Shopify's third-party transaction fee.

**You want to connect your own software.** On Basic, custom apps get limited data access.[^1] Check that a planned integration works there before you build it.

**You want to change checkout.** Your own content in the contact, shipping and payment steps needs Plus. The thank you and order status pages do not.[^2]

**Tracking.** App pixels can receive checkout and purchase events on every plan except Starter.[^2] Check the integration's other requirements before upgrading for tracking alone.

## Compare payment fees

Divide the extra monthly subscription cost by the rate reduction expressed as a decimal. For example, moving from Basic to Grow on monthly billing costs an additional $66. Standard online card rates fall by 0.2 percentage points. At $33,000 of qualifying sales, $33,000 × 0.002 equals $66. The fixed 30¢ per transaction cancels out because both plans charge it.[^1]

These are monthly sales volumes at which the fee difference equals the subscription difference, using the US prices above.[^1]

| Plan change | Billing basis | Standard online cards only | Third-party transaction fees only |
|---|---|---:|---:|
| Basic to Grow | Monthly | $33,000 | $6,600 |
| Basic to Grow | Annual, monthly equivalent | $25,000 | $5,000 |
| Grow to Advanced | Monthly | $147,000 | $73,500 |
| Grow to Advanced | Annual, monthly equivalent | $110,000 | $55,000 |

For a mixed store, calculate each portion separately. For example, $20,000 in standard online card sales and a separate $2,000 subject to third-party fees would save $40 plus $20 on Grow. That falls $6 short of the $66 monthly subscription increase. These examples exclude introductory offers, subscription credits and any changes in the payment provider's own fees.
