---
title: Timeline
summary: Shopify from a snowboard shop to a public company, and the platform changes that still explain old code and old advice.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/Shopify
  - https://www.shopify.com/news/shopify-launches-shopify-plus
  - https://www.shopify.com/news/the-most-flexible-scalable-and-high-performing-shopify-ever-major-platform-investments-unveiled-at-unite-2021-give-entrepreneurs-limitless-creative-power
  - https://changelog.shopify.com/posts/central-and-secure-customer-behavior-analysis-with-pixels
  - https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
  - https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
  - https://changelog.shopify.com/posts/we-ve-increased-the-product-variant-limit-to-2048
  - https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation
  - https://shopify.dev/docs/api/admin-rest/usage/rate-limits
  - https://support.google.com/google-ads/answer/15642481
---

## The company

| Date | Event |
|---|---|
| 2004 | Tobias Lütke and friends open Snowdevil, an online snowboard shop, on software he wrote himself |
| 2006 | That software becomes Shopify. The founders are Lütke, Daniel Weinand and Scott Lake |
| June 2009 | API and App Store |
| August 2013 | Shopify Payments, built with Stripe |
| February 2014 | Shopify Plus, for large brands |
| May 21, 2015 | Shares start trading |
| May 2023 | Sells its logistics business to Flexport and cuts about 20% of staff |
| March 31, 2025 | Moves its US listing from the NYSE to Nasdaq |

## The platform

| Date | Change | What it explains |
|---|---|---|
| June 2021 | Online Store 2.0: JSON templates, app blocks and the Dawn theme | Why guides mention `product.liquid` and your theme has `product.json` |
| October 2022 | Pixels get their own page in the admin | Where tracking belongs now |
| February 2023 | Shopify announces the end of `checkout.liquid` | |
| August 13, 2024 | `checkout.liquid` stops working for contact, shipping and payment | Why "Plus lets you add scripts to checkout" is wrong today |
| October 1, 2024 | The REST Admin API becomes legacy | |
| February 2025 | Google and Meta IDs in **Online Store → Preferences** become custom pixels | Custom pixels that nobody remembers creating |
| July 2025 | Pixels load on order status and customer account pages | |
| [[fact:shopify#order_status_scripts_end_plus]] | Old scripts end on the thank you and order status pages for Plus stores | Purchases that vanished from reports |
| October 15, 2025 | Products can have 2,048 variants instead of 100 | Apps that split one product into several |
| [[fact:shopify#order_status_scripts_end_other]] | The same for all other stores | Purchases that vanished from reports |
| October 1, 2026 | Apps from partners can no longer create script tags | |
| [[fact:shopify#script_tags_end]] | Remaining script tags stop loading (planned) | Old apps that will stop working |
