---
title: MediaMath
summary: MediaMath is a demand-side platform for programmatic ad buying. It went bankrupt in June 2023, and Infillion has sold it again since April 2024 as part of its own ad platform.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/guides/mobile-pixel-sdk
    quotes:
      - 'TerminalOne Advertiser ID (value from &mt_adid= of a JS pixel from a website)'
      - 'HTTP call to MediaMath’s MathTag servers'
      - 'https://pixel.mathtag.com/event/mob'
  - url: https://infillion.com/products/dsp/
    quotes:
      - 'Composable DSP for API-First, AI-Driven Media Buying'
      - 'premium, brand-safe inventory across video, CTV, audio, display, and digital out-of-home'
      - 'Activate through REST APIs, the Infillion Agent Connector, or direct UI access'
      - 'Run managed, self-serve, or agentic'
  - url: https://www.adexchanger.com/platforms/mediamath-files-for-bankruptcy/
    quotes:
      - 'MediaMath filed for Chapter 11 bankruptcy protection and not Chapter 7'
      - 'As of June 30, access to the platform will no longer be available.'
  - url: https://adexchanger.com/programmatic/infillion-confirms-that-its-buying-mediamaths-assets
    quotes:
      - "$22 million cash bid for MediaMath's DSP and DMP assets was approved in a Delaware bankruptcy court"
      - 'MediaMath, which filed for Chapter 11 protection on June 30'
  - url: https://www.adexchanger.com/platforms/infillion-is-gearing-up-to-relaunch-mediamath-next-year/
    quotes:
      - 'Infillion announced it has officially closed its acquisition of MediaMath'
  - url: https://newswire.com/view/content/next-generation-mediamath-launches-with-new-tools-and-capabilities-22311509
    quotes:
      - "now available for advertisers within Infillion's end-to-end platform"
      - 'NEW YORK, NY, April 29, 2024'
  - url: https://infillion.com/
    quotes:
      - 'Backed by industry-leading technologies including MediaMath, TrueX, InStadium, Gimbal and now Catalina.'
  - url: https://www.mediamath.com/
    quotes:
      - 'Composable DSP for API-First, AI-Driven Media Buying - Infillion'
  - url: https://apidocs.mediamath.com/guides/mcp/tool-reference
    quotes:
      - 'attribution.merit_pixels accepts 1–10 weighted entries'
      - 'Creates a new campaign under a specified advertiser.'
      - 'Searches agencies with filters for organization, data sharing, MFA posture, and status.'
  - url: https://apidocs.mediamath.com/guides/mcp/overview
    quotes:
      - 'Status: Closed Beta — Access is available to select clients.'
      - 'enabling AI systems to interact directly with the MediaMath platform through the Model Context Protocol (MCP) open standard'
  - url: https://apidocs.mediamath.com/apis/log-level-data-service
    quotes:
      - "stores each organization's data into a separate buckets using Amazon S3"
      - 'Updated 3x/day with a 365 day look back window'
---

MediaMath is a demand-side platform (DSP): software that bids for ad space across many exchanges at once. It covers video, connected TV, audio, display and digital out-of-home.[^2] Older material calls the platform **TerminalOne** and its tracking pixels **MathTags**, served from `mathtag.com`. Parts of the current documentation still do.[^1]

## One name, two companies

The first MediaMath filed for bankruptcy on June 30, 2023[^4] and cut off platform access the same day.[^3] A Delaware court approved the sale of the DSP and data platform to **Infillion** for $22 million,[^4] the purchase closed that September,[^5] and the product came back on April 29, 2024 inside Infillion's platform.[^6] The [timeline](doc:mediamath/history/timeline) has the details.

The name is now fading. `mediamath.com` forwards to a page that sells the "Infillion" DSP,[^8] and Infillion lists MediaMath as one of the technologies behind its platform.[^7] The API, the pixel domains and the developer documentation still say MediaMath. Treat guides written before mid-2023 as describing the old company: contracts, support and consent status have all changed.

## How it works

1. An organization holds agencies, agencies hold advertisers, and campaigns sit under an advertiser.[^9] See [roles and structure](doc:mediamath/admin/roles).
2. You put [event pixels](doc:mediamath/setup/install) on your site or app, or send the same events [from a server](doc:mediamath/setup/server-side).
3. Each campaign names up to ten of those pixels as **merit pixels**, the ones that count as [conversions](doc:mediamath/setup/track-events).[^9]
4. Strategies inside the campaign do the targeting and bidding.

You can run it through the interface, through the API, or have Infillion manage it.[^2] The Infillion Agent Connector, which lets an AI assistant run campaigns over MCP, is documented as a closed beta for selected clients.[^10]

Raw impression, event and conversion logs are available in Amazon S3, refreshed three times a day, with a year of history.[^11] That is worth asking for at the start, because it is also your way out if you change platform.

## Cost

We found no public price list. Ask for the platform fee, data fees and any charge for log files in writing.

## When to choose something else

- **Nobody on your team trades media.** A DSP needs someone looking after bids, inventory and data. Buy it as a managed service, or use a simpler ad network.
- **You cannot absorb a sudden stop.** Customers lost access within a day in 2023. That was a different owner, but keep your audience data and reports exportable with any DSP.
- **You rely on the IAB consent framework in Europe.** MediaMath is no longer on its vendor list. See [consent](doc:mediamath/setup/consent).
