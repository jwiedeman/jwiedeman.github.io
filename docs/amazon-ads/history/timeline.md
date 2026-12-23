---
title: Timeline
summary: How Amazon's ad products went from Amazon Marketing Services and the Amazon Advertising Platform to Amazon Advertising in 2018, Amazon Ads in 2021 and, in 2026, to the merged Amazon Ads Agent console, with the dates its measurement rules changed.
status: proven
checked: 2026-12-22
sources:
  - url: https://digiday.com/marketing/cheatsheet-everything-need-know-amazons-advertising-consolidation
    quotes:
      - "Headline Search Ads have been renamed Sponsored Brands."
      - "The Amazon Marketing Services Console is being renamed the Advertising Console."
      - "Amazon Advertising Platform is being renamed Amazon's DSP"
  - url: https://www.adexchanger.com/online-advertising/amazon-rebrands-its-ad-products-under-amazon-advertising/
    quotes:
      - "Wednesday, September 5th, 2018"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/release-notes/index.md
    quotes:
      - "Another major change with this release is using a 14-day attribution window for all applicable Sponsored Display metrics."
      - "Another major change with this release is using a 14-day attribution window for all applicable Amazon DSP metrics."
      - "In 2023, we deprecated Pixel functionality within Amazon DSP"
      - "we plan to shut off legacy Pixel APIs in Amazon DSP by August 1, 2024"
      - "Build audiences, measure and optimize campaign performance with Amazon Ads Events API (open beta) September 26, 2025"
      - "Consent Update For Amazon Ads December 1, 2025"
      - "Data uploaded without specifying a country code will be rejected."
      - "Events API now generally available October 15, 2026"
      - "Amazon Ad Tag session identifier cookie now available worldwide December 21, 2026"
      - "In North America, the Amazon Ad Tag (AAT) now sets a first-party cookie, aatSession, on your website."
  - url: https://ppc.land/meta-named-a-future-that-never-came-amazon-ads-agent-names-one-that-exists/
    quotes:
      - "At unBoxed in Nashville on November 11, 2025, it merged the Amazon DSP and the Ads Console into a single product called Campaign Manager and launched Ads Agent as an in-platform assistant."
      - "it retired the name Amazon DSP, replaced it with DVA, for display, video and audio, and merged the advertising console and the demand-side platform into a single interface relaunched as the Amazon Ads Agent"
      - "On October 19, 2021, MediaPost reported that Amazon Advertising had quietly become Amazon Ads, and that its annual conference, AdCon, would henceforth be called unBoxed."
  - url: https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta
    quotes:
      - "the Amazon Ads MCP Server is now in open beta"
  - url: https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
    quotes:
      - "An enforcement deadline of June 30, 2026 applies."
  - url: https://www.adexchanger.com/platforms/amazon-ads-and-the-amazon-dsp-get-an-agentic-rebrand/
    quotes:
      - "the de facto campaign setup (unless one toggles out of it), is called DVA+"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/conversions/01-overview.md
    quotes:
      - "CAPI v1 is being replaced by the Events API."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "flags any site still running the deprecated Simple Pixel"
  - url: https://ppc.land/north-america-no-longer-has-amazon-ad-tag-setup-to-itself/
    quotes:
      - "European and Far East accounts built theirs in Events Manager, a separate area of the campaign console."
  - url: https://advertising.amazon.com/resources/whats-new/view-attribution-updates-for-amazon-store-ads
    quotes:
      - "We are introducing a shopping-signal enhanced last-touch attribution model on January 1, 2026"
order: 1
---

| Date | Event |
|---|---|
| 5 September 2018 | Amazon puts its ad business under one name, Amazon Advertising.[^2] The Amazon Advertising Platform (AAP) becomes Amazon DSP, the Amazon Marketing Services (AMS) console becomes the advertising console, and Headline Search Ads become Sponsored Brands[^1] |
| October 2021 | Amazon Advertising quietly becomes Amazon Ads, and its AdCon conference becomes unBoxed, according to PPC Land citing MediaPost[^4] |
| 2023 | Pixels in Amazon DSP are deprecated in favor of the Ad Tag. Their APIs were due to shut off by 1 August 2024[^3] |
| 23 October 2023 | Version 3 reports for Sponsored Brands and Sponsored Display arrive, using a 14-day window[^3] |
| 6 March 2024 | Amazon DSP joins version 3 reporting, also with a 14-day window[^3] |
| 26 September 2025 | The Events API opens in beta[^3] |
| 11 November 2025 | At unBoxed, DSP and the advertising console are joined as Campaign Manager, and Ads Agent appears as an assistant inside it[^4] |
| 1 December 2025 | Amazon announces that uploads without a country code will be rejected, and that UK and EEA data also needs a consent signal[^3] |
| 1 January 2026 | Views of ads in the Amazon store are credited under a [stricter model](doc:amazon-ads/use/attribution#which-campaigns-count-views)[^11] |
| 2 February 2026 | The Amazon Ads MCP Server enters open beta[^5] |
| 30 June 2026 | The reported enforcement date for those consent rules[^6] |
| 29 September 2026 | At unBoxed, the merged console is relaunched as Amazon Ads Agent, and DVA (display, video and audio) replaces the name Amazon DSP.[^4] DVA+ becomes the default campaign setup[^7] |
| 15 October 2026 | The Events API leaves beta[^3] |
| November 2026 | The Ad Tag starts setting the `aatSession` cookie in North America[^3] |
| 21 December 2026 | `aatSession` goes worldwide[^3] |

The Events API is replacing the Conversions API (CAPI v1).[^8] We found no shutdown date in Amazon's documentation.

## Old names you will still meet

| Name | What it was |
|---|---|
| AMS, advertising console, Campaign Manager | Earlier names of the buying console[^1][^4] |
| AAP, Amazon DSP | Programmatic buying, now DVA[^1][^4] |
| Events Manager | The place where European and Far East accounts created their tags[^10] |
| Simple Pixel | A deprecated pixel that the Ad Tag Helper flags[^9] |
