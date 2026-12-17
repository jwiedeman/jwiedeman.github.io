---
title: Timeline
summary: How Amazon's ad products were renamed from Amazon Marketing Services and the Amazon Advertising Platform to Amazon Advertising, Amazon Ads, and in 2026 the merged Amazon Ads Agent console.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.thedrum.com/news/2018/09/06/amazon-rebrands-ad-services-divisions-amazon-advertising
  - https://www.mediapost.com/publications/article/367886/amazon-quietly-transitions-name-of-ad-business-in.html
  - https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta
  - https://advertising.amazon.com/library/news/unboxed-2026-news-announcements
  - https://www.adexchanger.com/platforms/amazon-ads-and-the-amazon-dsp-get-an-agentic-rebrand/
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
  - https://advertising.amazon.com/API/docs/en-us/release-notes/index
  - https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
  - https://ppc.land/north-america-no-longer-has-amazon-ad-tag-setup-to-itself/
order: 1
---

| Date | Event |
|---|---|
| September 2018 | Amazon Media Group, Amazon Marketing Services (AMS) and the Amazon Advertising Platform (AAP) are merged under one name, Amazon Advertising. AAP becomes Amazon DSP, AMS becomes the advertising console, and Headline Search Ads become Sponsored Brands |
| October 2021 | Amazon Advertising becomes Amazon Ads without a formal announcement, and its conference is renamed unBoxed |
| March 2024 | Version 3 reports apply a 14-day window to Sponsored Brands, Sponsored Display and DSP metrics |
| 2025 | Ads Agent is introduced at unBoxed as a conversational assistant inside the advertising console |
| February 2026 | The Amazon Ads MCP Server opens in beta for API partners |
| 30 June 2026 | Consent signals become mandatory for EEA and UK personal data sent through the Ad Tag and the conversions APIs |
| 29 September 2026 | At unBoxed 2026 the merged platform is named Amazon Ads Agent and replaces the advertising console. The name Amazon DSP is replaced by DVA (display, video and audio), and DVA+ becomes the default campaign setup |
| November 2026 | The Ad Tag gains the `aatSession` first-party cookie in North America, and Ads data manager can create tags for EU and FE accounts |

The Conversions API (CAPI v1) is being replaced by the Events API; Amazon's docs do not give a shutdown date.

Old names you will still meet: **AMS** and **advertising console** for the sponsored ads interface, **Campaign Manager** for its campaign screens, **AAP** and **Amazon DSP** for programmatic buying, **Events Manager** for the conversion setup screens, and **Simple Pixel** for an older Amazon pixel that the Ad Tag Helper now flags as deprecated.
