---
title: Timeline
summary: The Trade Desk was founded in 2009, launched its platform in 2011 and went public in 2016. It joined the S&P 500 in July 2025, left it in September 2026, and retires its old Solimar platform in early 2027.
status: proven
checked: 2026-12-22
recheck: 2027-02-02
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1671933/000167193326000014/ttd-20251231.htm
    quotes:
      - 'The Company was originally incorporated in November 2009 and is a Nevada corporation.'
      - 'began trading on the Nasdaq Global Market on September 21, 2016'
  - url: https://www.sec.gov/Archives/edgar/data/1671933/000104746916015606/a2229791z424b4.htm
    quotes:
      - 'Led by our co-founders, Jeff T. Green and David R. Pickles'
      - 'Mr. Green founded AdECN'
      - 'AdECN was acquired by the Microsoft Corporation'
      - 'initial public offering price of $18.00 per share'
      - 'We commercially launched our platform in May 2011.'
  - url: https://en.wikipedia.org/wiki/The_Trade_Desk
    quotes:
      - 'In mid-2020, Unified ID 2.0 (UID 2.0) launched as a second iteration'
      - 'a proprietary global user identity resolution tool called Unified ID'
  - url: https://press.spglobal.com/2025-07-14-The-Trade-Desk-Set-to-Join-S-P-500
    quotes:
      - 'will replace ANSYS Inc. (NASD: ANSS) in the S&P 500 effective prior to the opening of trading on Friday, July 18'
  - url: https://press.spglobal.com/2026-09-04-Bloom-Energy,-Illumina,-and-Everpure-Set-to-Join-S-P-500-Others-to-Join-S-P-100,-S-P-MidCap-400,-and-S-P-SmallCap-600
    quotes:
      - 'Sept 21, 2026 S&P 500 Deletion The Trade Desk TTD'
      - 'Sept 21, 2026 S&P SmallCap 600 Addition The Trade Desk TTD'
  - url: https://www.sec.gov/Archives/edgar/data/1671933/000119312526382690/d118889d8k.htm
    quotes:
      - 'On September 3, 2026, The Trade Desk, Inc.'
      - 'total workforce by approximately 15%'
  - url: https://open.thetradedesk.com/advertiser/docsApp/AdvertiserNews/news/doc/ReleaseNotes
    quotes:
      - 'Open Measurement (open beta) December 1, 2026'
      - 'Multi-touch attribution, which replaces last-touch attribution as the default in the platform UI'
  - url: https://open.thetradedesk.com/advertiser/docsApp/AdvertiserNews/news/doc/UpgradeSupport
    quotes:
      - 'Solimar retires in the platform UI first, with the Q1 release on February 2, 2027.'
      - 'Effective March 19, 2027, Kokai will be the only supported way to use The Trade Desk APIs.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixelPreviousVersions
    quotes:
      - 'The Trade Desk supports earlier versions of the universal pixel.'
      - 'value currency order_id v vf orderid'
      - 'policies region dpop dpor'
      - 'https://js.adsrvr.org/up_loader.1.1.0.js'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsStatic
    quotes:
      - 'Deprecated but still in use values may include the following: conv (conversion), envt (retargeting), and imp (impression).'
      - 'Universal pixels are more commonly used as they support all the functionality of static tracking tags'
  - url: https://js.adsrvr.org/up_loader.3.0.0.js
    quotes:
      - 'window.ttd_dom_ready='
      - 'window.TTDUniversalPixelApi=function'
  - url: https://www.thetradedesk.com/press-room/the-trade-desk-launches-kokai-a-new-media-buying-platform-that-brings-the-full-power-of-ai-to-digital-marketing
    quotes:
      - 'June 6, 2023 – Global advertising technology leader The Trade Desk (Nasdaq: TTD) today launched Kokai'
order: 1
---

| Date | Event |
|---|---|
| November 2009 | Incorporated.[^1] The founders are Jeff Green and Dave Pickles. Green had earlier founded the ad exchange AdECN, which Microsoft bought[^2] |
| May 2011 | Launches its platform commercially[^2] |
| September 21, 2016 | Shares start trading on Nasdaq,[^1] after an offering at $18.00 a share[^2] |
| 2018 | Releases Unified ID, its own identity product[^3] |
| Mid-2020 | Unified ID 2.0 follows, based on email addresses and phone numbers instead of cookies[^3] |
| June 6, 2023 | Launches Kokai, the current version of the platform[^12] |
| July 18, 2025 | Joins the S&P 500, replacing Ansys[^4] |
| September 3, 2026 | Announces job cuts of about 15%[^6] |
| September 21, 2026 | Leaves the S&P 500 for the S&P SmallCap 600[^5] |
| December 1, 2026 | Opens the Open Measurement beta to everyone. Multi-touch replaces last touch as the default in the interface[^7] |
| February 2, 2027 | Planned: Solimar, the previous version, is removed from the interface[^8] |
| [[fact:the-trade-desk#solimar_api_end]] | Planned: Solimar API features are retired[^8] |

The 2018 and 2020 dates come from Wikipedia. The rest come from The Trade Desk's filings, press release and documentation, and from S&P.

## Recognize old tracking code

| What you find | What it is |
|---|---|
| `up_loader.1.1.0.js`, `ttd_dom_ready`, `TTDUniversalPixelApi` | Earlier universal pixel. Still supported[^9] |
| `v`, `vf`, `orderid`, `dpop`, `dpor` in a pixel | Old names for `value`, `currency`, `order_id` and the opt-out fields `policies` and `region`[^9] |
| An image from `insight.adsrvr.org/track/pxl/` | Static tracking tag. The universal pixel can do everything it does[^10] |
| The same address with `conv`, `envt` or `imp` instead of `pxl` | Deprecated static tags, still in use on some sites[^10] |

The version 3 loader still defines `ttd_dom_ready` and `TTDUniversalPixelApi`,[^11] so old inline code can find them if you change only the loader's address. We read this in the file and did not test it.

Before you remove an old tag, note its advertiser and pixel IDs and ask whether any audience or conversion still uses them. For the current code, see [install](doc:the-trade-desk/setup/install).
