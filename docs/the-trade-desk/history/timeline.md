---
title: Timeline
summary: The Trade Desk was founded in 2009, listed on Nasdaq in 2016, launched Unified ID 2.0 in 2020 and joined the S&P 500 in July 2025.
status: reviewed
checked: 2026-12-16
sources:
  - https://en.wikipedia.org/wiki/The_Trade_Desk
  - https://investors.thetradedesk.com/news-and-events/news/news-details/2025/The-Trade-Desk-to-Join-the-SP-500-Index/default.aspx
  - https://unifiedid.com/docs/intro
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
order: 1
---

| Date | Event |
|---|---|
| 2009 | Founded by Jeff Green and Dave Pickles, who had met at Microsoft after it bought Green's ad exchange, AdECN |
| September 21, 2016 | Initial public offering on Nasdaq, ticker TTD |
| 2020 | Unified ID 2.0 launched as a successor to The Trade Desk's earlier cookie-based Unified ID. It is now an open-source framework with its own documentation site |
| July 18, 2025 | Joins the S&P 500 index |

The founding and IPO dates come from Wikipedia's summary of company filings; the S&P 500 date from the company's own release.

## Tracking code versions

| Version | Status |
|---|---|
| `up_loader.1.1.0.js` with `ttd_dom_ready` | Older universal pixel. Still supported, but upgrade for single-page apps |
| `up_loader.3.0.0.js` with `ttdConversionEvents` | Current. Sends events to the Real-Time Conversion Events API from the browser |
| Static tracking tag (`/track/pxl`) | Image pixel for single pages; replaced in practice by the universal pixel |
| `tracker_id`, `upixel_id` API fields | Deprecated in favor of `pixel_id` |

If you inherit a site with old Trade Desk code, check which advertiser and pixel IDs it uses before removing it; old tags may still feed live audiences.
