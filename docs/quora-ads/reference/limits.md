---
title: Limits
summary: The published numbers that constrain a Quora Ads setup, including budgets, bidding thresholds, conversion windows, ad copy lengths and API batch size.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/pricing
    quotes:
      - "Quora Ads has a $5 minimum daily budget per campaign. There are no account-level minimums"
      - "Pay per video view (minimum 3 seconds)"
  - url: https://business.quora.com/advertising/what-works
    quotes:
      - "Target CPA works best once an ad set is reaching about 20 conversions a week"
      - "After two days and 10 click-through conversions in seven days, it's eligible for oCPM Auto"
      - "Once your seed audience reaches 3,000 site visitors or 500 emails, add a lookalike ad set"
      - "up to 12 fields"
      - "3–60 seconds, MP4 or MOV, 16:9 at 1280 × 720, 70 MB or less"
  - url: https://business.quora.com/resources/cpa-cpc-auto-bidding-best-practices
    quotes:
      - "For CPC auto-bidding, your campaign needs to have spent at least $40 over the last two days"
      - "approximately five days to begin working effectively, during which you won't be able to make changes to the bid"
  - url: https://martech.org/quora-adds-features-to-help-advertisers-measure-and-attribute-conversions-more-accurately
    quotes:
      - "Advertisers can indicate a 1-90 day click-through or a 1-30 day view-through"
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "Headlines are capped at 65 characters and body text at 105"
      - "40 characters maximum"
      - "Any answer over 250 characters that meets Quora's content policy"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'v="qclid",g="quora_qclid",w=7776e3'
      - 'document.cookie=g+"="+t+"; max-age="+w'
  - url: https://github.com/segmentio/action-destinations/blob/main/packages/destination-actions/src/destinations/quora/trackConversion/constants.ts
    quotes:
      - "Maximum number of events Quora accepts in a single batch request"
      - "MAX_BATCH_SIZE = 1000"
  - url: https://newage.agency/en/blog/quora-ads/amp/
    quotes:
      - "Minimum bid: $0.01"
      - "Minimum bid: $0.20"
      - "The initial billing threshold is $25"
      - "expire after 360 days, with any unused balance forfeited"
  - url: https://business.quora.com/advertising/ad-specs
    quotes:
      - "Display URL30 characters"
      - "Landing page URL1,024 characters"
      - "PNG or JPG, 2 MB max, 16:9 to 4:5, at least 580 px wide"
order: 2
---

## Budget and bidding

| Limit | Value |
|---|---|
| Minimum daily budget | [[fact:quora-ads#min_daily_budget]], no account minimum[^1] |
| Minimum bid, according to an agency guide | $0.01 for clicks, $0.20 per 1,000 impressions[^8] |
| Billable video view | 3 seconds[^1] |
| Target CPA bidding | About [[fact:quora-ads#conversion_bidding_minimum]][^2] |
| Automatic conversion bidding | Two days on Target CPA and 10 click-through conversions in seven days[^2] |
| Automatic click bidding | $40 spent in the last two days[^3] |
| Settling time for automatic bidding | About five days, during which the bid is locked[^3] |
| First card charge, according to an agency guide | When spend reaches $25[^8] |
| Prepaid balance, according to the same guide | Expires after 360 days, unused money is lost[^8] |

## Measurement

| Limit | Value |
|---|---|
| Click-through window | 1 to 90 days[^4] |
| View-through window | 1 to 30 days[^4] |
| Click ID cookie | 90 days, less in [some browsers](doc:quora-ads/use/attribution#the-click-id)[^6] |
| Conversion API batch | 1,000 events, according to Segment's integration[^7] |

## Audiences and ads

| Limit | Value |
|---|---|
| Lookalike seed, as Quora recommends | 3,000 site visitors or 500 emails[^2] |
| Business name | 40 characters[^5] |
| Headline and body text | 65 and 105 characters[^5] |
| Display URL and landing page URL | 30 and 1,024 characters[^9] |
| Image | PNG or JPG, up to 2 MB, at least 580 pixels wide[^9] |
| Answer you can promote | More than 250 characters[^5] |
| Lead form | 12 fields[^2] |
| Video | 3 to 60 seconds, MP4 or MOV, up to 70 MB[^2] |

## Not confirmed

The public pages we could read do not say how long Quora keeps pixel data, how old a conversion may be when sent through the Conversion API, or the API's rate limits. Quora's help center and API schema page could not be read for this page, so look there first.
