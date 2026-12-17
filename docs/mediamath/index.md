---
title: MediaMath
summary: MediaMath is a self-serve demand-side platform for programmatic ad buying; it collapsed into bankruptcy in June 2023 and has been sold again since April 2024 as "MediaMath by Infillion".
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/
  - https://infillion.com/products/dsp/
  - https://newswire.com/view/content/next-generation-mediamath-launches-with-new-tools-and-capabilities-22311509
  - https://www.adexchanger.com/platforms/infillion-is-gearing-up-to-relaunch-mediamath-next-year/
  - https://marketingdive.com/news/mediamath-files-bankruptcy-dsp-programmatic/686006
  - https://infillion.com/blog/looking-for-a-successor-to-xandr-mediamath-is-engineered-for-whats-next/
---

MediaMath is a demand-side platform (DSP): software that agencies and advertisers use to bid for ad impressions across many exchanges at once, in display, video, audio, connected TV and out-of-home. Its platform was long known as **TerminalOne** (T1) and its tracking pixels as **MathTags**, served from `mathtag.com`.

## Status

On June 30, 2023 MediaMath filed for Chapter 11 bankruptcy in Delaware and cut off platform access the same day. Campaigns stopped, and customers moved to other DSPs. In August 2023 the court approved the sale of its DSP and data platform to **Infillion**, a video and location ad company, for about $22 million; the sale closed in September 2023. Infillion relaunched the DSP on April 29, 2024 as part of its own platform, and now sells it as "MediaMath by Infillion" or simply the Infillion DSP.

So the name, the API (`api.mediamath.com`) and the pixel domains survive, but the company behind them, the contracts, the support desk and much of the documentation changed. Material dated before mid-2023, including most third-party guides, describes the old company.

## How it works

1. Your organization holds agencies, which hold advertisers, campaigns and strategies. See [roles and structure](doc:mediamath/admin/roles).
2. You place **event pixels** on your site or app. They build audiences and record conversions. See [install](doc:mediamath/setup/install).
3. Each campaign names one or more **merit pixels** as its conversion goal, with post-click and post-view windows. See [conversions](doc:mediamath/setup/track-events).
4. Strategies set targeting, inventory and bidding; MediaMath bids in real time and reports results.

## What it costs

Pricing is negotiated with Infillion and not published. We could not confirm the current fee structure.

## Who it suits

- Agencies and in-house trading desks that want to run programmatic buying themselves, especially through the API.
- Teams leaving Microsoft's Xandr DSP, which Infillion has targeted since Microsoft announced Xandr's wind-down.

## When to use something else

- **You want ads without a trading team.** A DSP needs people who manage bids, inventory and data daily. Managed services or self-serve ad networks are simpler.
- **You need long-term vendor certainty.** The 2023 collapse cut off customers overnight. Keep your audiences, pixels and reporting portable.
- **You buy in the EU under TCF.** MediaMath is not in the current (TCF v2.2) IAB Global Vendor List. See [consent](doc:mediamath/setup/consent).
