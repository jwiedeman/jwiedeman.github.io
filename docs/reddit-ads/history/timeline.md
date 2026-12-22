---
title: Timeline
summary: Dated changes to Reddit's ad business and its measurement tools, from the first ads in 2006 to the changes announced for 2027.
status: proven
checked: 2026-12-22
recheck: 2027-02-08
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1713445/000162828024006294/reddits-1q423.htm
    quotes:
      - "We started selling advertisements on Reddit in 2006. We began more meaningfully investing in our own ad technology and foundation in 2018."
      - "Starting in 2022, we introduced new automated bidding solutions."
      - "we offer a variety of tools, like the Reddit Pixel and Reddit Conversion API, to measure offsite events"
  - url: https://www.cnbc.com/2024/03/21/reddit-ipo-rddt-starts-trading-on-nyse.html
    quotes:
      - "as Reddit begins trading on the NYSE, in New York, March 21, 2024"
  - url: https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice
    quotes:
      - "Starting July 13th, 2026, all ad groups and campaign budget optimization (CBO) campaigns require a conversion_pixel_id to be set."
  - url: https://ads-api.reddit.com/docs/blog/07-2026-monthly-update
    quotes:
      - "Reddit released the Data Deletion API on July 14, 2026"
  - url: https://ads-api.reddit.com/docs/blog/system-users-open-beta
    quotes:
      - "September 3, 2026"
      - "System Users are now available in Open Beta for the broader developer community."
  - url: https://ads-api.reddit.com/docs/blog/09-2026-monthly-update
    quotes:
      - "Onsite Lead Generation Forms are no longer supported. As of September 30, new form creation requests return 410 Gone, and existing onsite form ads have been paused."
  - url: https://ads-api.reddit.com/docs/blog/introducing-versioning
    quotes:
      - "October 20, 2026"
      - "a new Ads API version will be released each quarter"
  - url: https://ads-api.reddit.com/docs/blog/pixel-creation-changes
    quotes:
      - "We will stop automatically creating a Pixel for each new Reddit ad account on February 8, 2027."
      - "Accept the p2_ prefix used by new Pixels."
  - url: https://business.reddithelp.com/articles/Knowledge/How-much-do-Reddit-Ads-cost
    quotes:
      - "Starting February 10, 2027, cost cap will no longer be available for lower funnel objectives such as sales, app promotion, or lead generation."
  - url: https://ads-api.reddit.com/docs/v3/guides/versioning
    quotes:
      - "it reaches end of support at the end of Q3 2027"
      - "All v2 endpoints except the Conversions API (CAPI) have been sunsetted."
  - url: https://ads-api.reddit.com/docs/blog/december-2026-reporting-api-changes
    quotes:
      - "The effective date for these changes is December 8, 2026."
      - "Late-arriving conversion data associated with a prior hour or day will be reflected when historical data is corrected during the daily refresh."
order: 1
---

| When | What happened |
|---|---|
| 2006 | Reddit started selling ads[^1] |
| 2018 | Reddit began to invest seriously in its own ad technology[^1] |
| 2022 | Reddit introduced new automated bidding options[^1] |
| March 21, 2024 | Reddit, Inc. began trading on the New York Stock Exchange[^2] |
| July 13, 2026 | The Ads API began to require a conversion pixel on every ad group and on campaigns using campaign budget optimization[^3] |
| July 14, 2026 | The Data Deletion API was released[^4] |
| September 3, 2026 | System Users, business-owned identities for software, entered open beta[^5] |
| September 30, 2026 | Lead forms hosted on Reddit ended, and ads using them were paused[^6] |
| October 20, 2026 | Reddit announced a new Ads API version every quarter[^7] |
| December 8, 2026 | Conversions that arrive late began to be added to past days in a daily refresh[^11] |

Announced for 2027:

| When | What changes |
|---|---|
| February 8, 2027 | Reddit stops creating a pixel automatically for new ad accounts; new pixels use the `p2_` prefix[^8] |
| February 10, 2027 | Cost cap bidding ends for sales, app promotion and lead generation objectives[^9] |
| End of September 2027 | Ads API v3 reaches end of support[^10] |

The Reddit Pixel and a Conversions API were both on offer by the time of Reddit's 2024 stock filing.[^1] We found no primary source for when either launched. All of the v2 Ads API except its Conversions API has been shut down,[^10] but Reddit's page does not date it.
