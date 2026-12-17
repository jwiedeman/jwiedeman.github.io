---
title: Plans and prices
summary: US prices, fees and the differences between plans that change what you can do, not only what you pay.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.shopify.com/pricing
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
  - https://shopify.dev/docs/apps/build/checkout/technologies
  - https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits
order: 1
---

US prices on December 16, 2026. Other countries differ.

| | Basic | Grow | Advanced | Plus |
|---|---|---|---|---|
| Per month, paid monthly | $39 | $105 | $399 | From $2,300 |
| Per month, paid yearly | $29 | $79 | $299 | Ask sales |
| Online card rate (Shopify Payments) | 2.9% + 30¢ | 2.7% + 30¢ | 2.5% + 30¢ | From 2.25% + 30¢ |
| Extra fee with another payment provider | 2% | 1% | 0.6% | 0.2% |
| Admin users besides the owner | [[fact:shopify#users_basic]] | [[fact:shopify#users_grow]] | [[fact:shopify#users_advanced]] | [[fact:shopify#users_plus]] |
| Inventory locations | 10 | 10 | 10 | 200 |
| Customize checkout steps | No | No | No | Yes |

Older guides call the Grow plan "Shopify". There is also an **Agentic** plan with no monthly fee for selling only through AI channels. The old Starter plan is closed to new stores.

## What decides it

**You need a second person in the admin.** That means Grow. Basic allows only the owner. Agencies and freelancers can still get in on any plan with a [collaborator account](doc:shopify/admin/collaborators).

**Card fees.** The lower rate pays for Grow once online card sales pass roughly $33,000 a month: 0.2% of that is $66, the gap between the two monthly prices. The step to Advanced is $294, so it needs about $147,000.

**You cannot use Shopify Payments.** The extra fee is charged on top of what your provider takes. Compare plans with it included.

**You want to change checkout.** Content in the contact, shipping and payment steps needs Plus. The thank you and order status pages do not.

**Tracking.** This is not a reason to upgrade. Pixels see checkout and purchases on Basic just as they do on Plus. Advice that says otherwise describes a system Shopify has shut down.

## If you move down

Users above the new plan's limit are suspended: pending invitations first, then those who have not logged in for longest. Choose who to remove before you change the plan.
