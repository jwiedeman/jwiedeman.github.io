---
title: Outbrain
summary: Outbrain places paid links to your content in recommendation boxes on publisher sites; since 2025 it is the direct-response arm of Teads, still run from the Amplify dashboard.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/what-is-outbrain-amplify/
    quotes:
      - "allow your content to appear as recommendations on the web's largest premium publisher sites"
  - url: https://www.outbrain.com/help/advertisers/pricing-billing-model/
    quotes:
      - "Outbrain runs on a Cost-Per-Click, or CPC, pricing model."
      - "you may be charged up to 20% more than your budget"
      - "a processing fee around 3% that will be charged on top of the actual media spend"
  - url: https://www.sec.gov/Archives/edgar/data/1454938/000095015725000478/ex99-1.htm
    quotes:
      - "following Outbrain's acquisition of Teads in February 2025"
      - "corporate renaming from \"Outbrain Inc.\" to \"Teads Holding Co.\""
  - url: https://www.outbrain.com/help/advertisers/
    quotes:
      - "Outbrain Direct Response (ODR) by Teads"
      - "Outbrain Direct Response is subsidiary of the new Teads."
  - url: https://www.fool.com/earnings/call-transcripts/2026/05/08/teads-tead-q1-2026-earnings-transcript/
    quotes:
      - "which is the legacy Outbrain stack"
      - "We are integrating Outbrain's industry-leading performance algorithms into Teads Ad Manager"
      - "These partners activate through Teads Ad Manager or TAM"
  - url: https://www.sec.gov/Archives/edgar/data/1454938/000145493826000077/tead-20260930.htm
    quotes:
      - "with a more pronounced decline in Direct Response & SME"
      - "Direct Response & SME delivered approximately $20 million in Ex-TAC Gross Profit in the three months ended September 30, 2026, compared to approximately $38 million"
      - "This decline disproportionately impacts our Direct Response & SME advertisers"
  - url: https://www.outbrain.com/help/advertisers/conversion-tracking/
    quotes:
      - "Without properly passing consent, you will not be able to track conversions using the Outbrain Pixel."
      - "Both steps - pixel installation and conversion creation - are necessary"
  - url: https://www.outbrain.com/help/advertisers/performance-metrics/
    quotes:
      - "our system optimizes toward what content/traffic sources are most likely to receive clicks"
      - "Setting a higher CPC increases your campaign's prioritization"
      - "Our platform optimizes for clicks by default"
  - url: https://www.outbrain.com/help/advertisers/amplify-api/
    quotes:
      - "Currently, the Amplify API is available for a select number of partners by request."
  - url: https://www.outbrain.com/help/advertisers/track-conversions-using-the-outbrain-pixel/
    quotes:
      - "(but does not click) and later converts within the next 24 hours"
---

Outbrain shows promoted links as recommendations on publisher sites.[^1] Advertisers buy them in the **Amplify** dashboard and pay per click.[^2]

## Who owns it now

Outbrain bought the ad company Teads in February 2025, then renamed itself **Teads Holding Co.** that June.[^3] The Outbrain advertiser product carries on as "Outbrain Direct Response by Teads".[^4]

Two buying tools now sit side by side. Amplify, which Teads' chief executive called "the legacy Outbrain stack", serves performance advertisers. Big brands and agencies use Teads Ad Manager, and Outbrain's performance algorithms are being built into it.[^5] We found no announced end date for Amplify.

## How it works

1. You create campaigns in Amplify with a budget and a cost per click.
2. By default the system favors the ads and sites most likely to get clicks, and a higher bid raises your priority. A conversion bid strategy changes the goal to conversions.[^8]
3. You add the [Outbrain pixel](doc:outbrain/setup/install) and create [conversions](doc:outbrain/setup/track-events). Both steps are needed.[^7] Or you send conversions [from your server](doc:outbrain/setup/server-side).
4. Amplify credits a conversion to a click, or to an ad that was seen but not clicked in the last [[fact:outbrain#view_window]].[^10]

## What it costs

You pay for each click at the CPC you set. A campaign can run up to 20% over its budget, and card payments carry a fee of about 3%.[^2] Taxes and country surcharges are on [pricing and billing](doc:outbrain/admin/plans).

## When to use something else

- **You target the EU or UK without a supported consent tool.** The pixel cannot track conversions there.[^7] See [consent](doc:outbrain/setup/consent).
- **You run brand or TV campaigns.** Teads sells those through Teads Ad Manager.[^5]
- **You need an open API.** The Amplify API is in beta, for selected partners, by request.[^9]
- **You need volume that will hold.** Teads reports falling traffic on publisher sites, and says it hits direct-response advertisers hardest. Gross profit from that business, after payments to publishers, was about $20 million in the third quarter of 2026, against about $38 million a year before.[^6]
