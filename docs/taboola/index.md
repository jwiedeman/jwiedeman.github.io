---
title: Taboola
summary: Taboola places your ads in the "recommended for you" boxes and other slots on news and portal sites; advertisers now buy through Taboola's Realize platform and track results with the Taboola Pixel.
status: reviewed
checked: 2026-12-16
sources:
  - https://realize.com/help/en/articles/3878001-how-realize-works
  - https://realize.com/help/en/articles/10740703-taboola-ads-to-realize-what-s-new
  - https://realize.com/help/en/articles/3878008-realize-account-organization
  - https://realize.com/help/en/articles/3878003-pricing-model-and-billing-basics
  - https://developers.taboola.com/pixel/docs/pixel-overview
  - https://developers.taboola.com/pixel/docs/attribution-models
  - https://www.taboola.com/about
---

Taboola runs ad slots on thousands of publisher sites, best known as the grid of sponsored headlines under news articles. Publishers use Taboola to fill those slots and earn money; advertisers pay to appear in them. Since February 2025 the advertiser side has been called **Realize**, the successor to Taboola Ads, at [[fact:taboola#platform_url]]. It sells display and vertical video formats as well as native ads. The tracking code is still called the Taboola Pixel, and Taboola remains the company and the contract party.

This book covers the advertiser side: buying campaigns and measuring them.

## How it works

1. You open a Realize account. Each account has one currency, fixed at sign-up, and holds campaigns, which hold ads. Agencies get a **network** above several accounts.
2. You install the [Taboola Pixel](doc:taboola/setup/install) on your site and define [conversions](doc:taboola/setup/track-events).
3. You bid per click (CPC) or per thousand impressions (CPM). Taboola's algorithm ranks ads by expected click-through rate and bid and learns which readers convert.
4. Clicks land on your page with a `tblci` click ID. The pixel or your server sends conversions back, and Realize credits them to the click within [the attribution window](doc:taboola/use/attribution).

## What it costs

You pay your bid per click or per thousand impressions; there is no platform fee in Taboola's published billing articles. Billing is automatic by card (charged in steps, typically $100), monthly invoice against a credit limit, or prepayment. When spend reaches the credit limit or the prepaid amount, the account freezes until you pay. See [plans and billing](doc:taboola/admin/plans).

## Who it suits

- Advertisers with content that reads well as a headline: articles, offers, quizzes, apps, subscriptions.
- Performance marketers who will install the pixel and let the bidder optimize to conversions.
- Brands that want reach on major publishers outside search and social.

## When to use something else

- **You cannot or will not track conversions.** Native traffic varies widely in quality. Without the pixel or a postback, you cannot tell good sites from bad.
- **Brand safety matters more than reach.** Placements sit next to other sponsored headlines that may be low quality; you control this only through site blocking and targeting.
- **You expect its numbers to match GA4.** Realize counts every conversion inside its window and reports it on the click date. It will claim conversions that other channels also claim.
- **You need self-service user management.** Adding and removing people goes through Taboola support.
