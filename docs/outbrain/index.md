---
title: Outbrain
summary: Outbrain places paid links to your content in "recommended for you" boxes on publisher sites; since 2025 it is the direct-response arm of Teads, still run from the Amplify dashboard.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/what-is-outbrain-amplify/
  - https://www.outbrain.com/help/advertisers/
  - https://www.outbrain.com/help/advertisers/pricing-billing-model/
  - https://www.outbrain.com/help/advertisers/conversion-tracking/
  - https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
  - https://www.sec.gov/Archives/edgar/data/1454938/000095015725000478/ex99-1.htm
  - https://www.fool.com/earnings/call-transcripts/2026/05/08/teads-tead-q1-2026-earnings-transcript/
---

Outbrain shows promoted links, with a headline and image, in the recommendation widgets under articles on news and publisher sites. Advertisers buy those placements in the **Amplify** dashboard and pay per click.

## Who owns it now

Outbrain bought the video ad company Teads in February 2025 and renamed itself **Teads Holding Co.** in June 2025 (Nasdaq: `TEAD`). The Outbrain advertiser product did not disappear: the help centre now calls it "Outbrain Direct Response by Teads", a unit for affiliate and direct-response advertisers, and the dashboard is still Amplify. In its May 2026 earnings call, Teads described Amplify as the "legacy Outbrain stack" for its performance business and said it is folding Outbrain's bidding algorithms into **Teads Ad Manager**. Expect the names, the pixel and the dashboard to keep moving toward Teads; some help articles already say "Teads Conversion Pixel".

## How it works

1. You create an Amplify account (Outbrain calls it a *marketer*) and campaigns with a budget and a cost per click.
2. Outbrain's algorithm shows each ad where it predicts readers will click, favoring higher click-through rates and bids.
3. You add the [Outbrain pixel](doc:outbrain/setup/install) and define [conversions](doc:outbrain/setup/track-events), or send them [from your server](doc:outbrain/setup/server-side).
4. Conversions are credited to the click, or to a viewable impression within [[fact:outbrain#view_window]].

## What it costs

You pay the CPC you set, per click, until the campaign budget runs out. Clicks on ads already shown can arrive after the cap, so you can be charged up to 20% over budget. Card payments carry a processing fee of about 3% (4% in Brazil) on top of spend. See [pricing and billing](doc:outbrain/admin/plans).

## Who it suits

- Publishers, affiliates and direct-response advertisers with content or offers that work as a headline.
- Advertisers who will track conversions and let automatic bidding optimize.

## When to use something else

- **You target the EU or UK and have no IAB-registered consent tool.** The pixel records nothing for those visitors without a valid consent signal. See [consent](doc:outbrain/setup/consent).
- **You want brand campaigns or video.** Those are Teads' core products and are sold through Teads Ad Manager.
- **You need a stable long-term integration.** The product is being merged into Teads; check with your account manager before building on the Amplify API, which is in limited beta.
