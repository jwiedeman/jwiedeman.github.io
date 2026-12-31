---
title: Attribution settings
summary: Meta credits a conversion to an ad if it falls within the ad set's click, engagement and view windows; in 2026 a click came to mean a link click only, and the 7-day and 28-day view windows left the reporting API.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights
    quotes:
      - "Each ad set has its own attribution setting value."
      - "The `default` option means `[&quot;7d_click&quot;,&quot;1d_view&quot;]`."
  - url: https://developers.facebook.com/docs/marketing-api/reference/ad-campaign-group
    quotes:
      - "select a combination of click-through or view-through windows of 1 day or 7 days"
      - "This is different from the attribution window you use for ads reporting."
      - "1-day click&lt;br&gt;7-day click&lt;br&gt;1-day click and 1-day view&lt;br&gt;7-day click and 1-day view"
      - "1-day click and 1-day engaged-view"
      - "you can only use 1-day click for `attribution_spec`"
  - url: https://developers.facebook.com/docs/marketing-api/reference/ad-campaign/
    quotes:
      - "CLICK_THROUGH, VIEW_THROUGH, ENGAGED_VIDEO_VIEW"
      - "Conversion attribution spec used for attributing conversions for optimization."
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices
    quotes:
      - "Beginning June 10, 2025, to reduce discrepancies with Meta Ads Manager"
      - "s will be based on ad set level attribution settings"
      - "whereas off-Meta actions (e.g., Web Purchases) will leverage conversion-based reporting time"
  - url: https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/
    quotes:
      - "7-day view (7d_view) and 28-day view (28d_view) attribution windows will no longer be returned"
      - "attribution windows like 1-day click, 7-day click, 28-day click, 1-day engaged view, and 1-day view will continue to be available"
      - "total values for API fields are unaffected by the above changes and will continue to be available for up to 37 months"
      - "will be limited to 13-month's of historical data"
  - url: https://developers.facebook.com/docs/graph-api/changelog/non-versioned-changes/jan-19-2021
    quotes:
      - "we will use 7d_click and 1d_view by default"
      - "The following changes will go into effect when Apple enforces their AppTrackingTransparency prompt requirement."
      - "we will be replacing the account-level setting with a new attribution setting that can be set at the ad set level"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
    quotes:
      - "You can use only matched events for ads attribution and ad delivery optimization."
  - url: https://developers.facebook.com/docs/marketing-api/guides/lift-studies/
    quotes:
      - "Conversion Lift Measurement is currently limited. Please contact your Meta Representative for information about obtaining access."
      - "you create a randomized **test group** of Accounts Center accounts that see your ads and **control group**"
  - url: https://ppc.land/meta-rewrites-click-attribution-rules-finally-aligning-with-google-analytics/
    quotes:
      - "to exclusively include link clicks."
      - "Meta is renaming engaged-view attribution to engage-through attribution."
      - "will now also absorb conversions that come from share, save, or other non-link-click actions"
      - "updated the definition of an engaged view for video ads from 10 seconds to 5 seconds"
      - "published on March 3, 2026"
      - "Timing will vary across accounts"
      - "global rollout of Incremental Attribution"
  - url: https://sociallyin.com/blog/meta-attribution-changes/
    quotes:
      - "Meta's default attribution setting is 7-day click, 1-day view and 1-day engagement"
      - "starting 5 November 2026, click results would report website and in-store conversions only after link clicks"
      - "falls outside the 1-day engage-through window and may no longer be reported"
      - "The attribution window and model stay the same. What changes is which conversions can be measured."
      - "reported purchases and ROAS can rise with no change in real sales"
      - "From 12 January 2026, the Ads Insights API stopped returning 7-day and 28-day view attribution windows"
order: 1
---

Meta Ads attribution counts a conversion for an ad when the person who converted had clicked, engaged with or viewed that ad within a set time before. The default is [[fact:meta-ads#default_attribution]], according to the agency Sociallyin.[^10] The **attribution setting** fixes those windows, and each ad set has its own.[^1] It decides which conversions Meta optimizes toward.[^3]

## The windows

| Type | Options | Counts |
|---|---|---|
| Click-through | 1 day, 7 days[^2] | Website and store conversions after a click on a link in the ad[^9] |
| Engage-through | 1 day[^10] | Conversions after another action, such as a like, share or save, or after 5 seconds of a video ad[^9] |
| View-through | None, 1 day[^2] | Conversions after seeing the ad without clicking or engaging |

Meta's help pages need a browser to render, so the definitions come from PPC Land's report of Meta's announcement,[^9] and the default from the agency Sociallyin.[^10] In the Ads Insights API, the `default` window option means only 7-day click and 1-day view.[^1]

Not every ad set can use every window. Meta's API reference still uses the old name, engaged-view, and does not list it for website conversions: there it gives a 1-day or 7-day click, alone or with a 1-day view. Campaigns optimized for app installs use a 1-day click, alone or with a 1-day view, a 1-day engaged view or both. Many other goals allow only a 1-day click.[^2] In the API the setting is the ad set's `attribution_spec`, with event types `CLICK_THROUGH`, `VIEW_THROUGH` and `ENGAGED_VIDEO_VIEW`.[^3]

The window you optimize for and the window you report on are separate.[^2] You can look at the same ad set under a different window without changing how it is delivered.

## What changed

- **2021:** when Apple began to enforce its tracking prompt, Meta moved the setting from the ad account to the ad set. Reporting calls that name no window began to use 7-day click and 1-day view.[^6]
- **June 10, 2025:** API reports began to follow each ad set's own setting, to match Ads Manager more closely.[^4]
- **January 12, 2026:** the Ads Insights API stopped returning 7-day view (`7d_view`) and 28-day view (`28d_view`) results.[^10] 1-day click, 7-day click, 28-day click, 1-day engaged view and 1-day view remain.[^5]
- **2026, account by account:** click-through began to count link clicks only. Likes, shares and saves used to count as clicks; they moved to engaged-view, renamed engage-through, and its video threshold fell from 10 seconds to 5. Meta announced this on March 3 and rolled it out gradually.[^9] A notice in Ads Manager gave November 5 as the date, according to Sociallyin.[^10]
- **November 12, 2026:** Meta began to match some purchases to ad views [on the customer's device](doc:meta-ads/setup/install#settings-that-change-what-the-pixel-sends). Windows did not change, but reported purchases can rise without any change in sales.[^10]

Mark these dates on any report that crosses them. A purchase three days after a like used to fall in the 7-day click window; now it is outside the 1-day engage-through window and may not be reported at all.[^10] That is a reporting change, not a lost sale. Totals go back up to [[fact:meta-ads#insights_retention]], but breakdowns of unique counts only 13 months,[^5] so export those if you need longer comparisons.

## Reading the numbers

- **View-through credit is generous.** Someone who scrolled past the ad and bought within a day counts. Look at click-through alone when you want click-driven results only.
- **Website conversions are dated by the conversion, not the click.**[^4] Sales from an ad you stopped last week can still appear this week.
- **Meta and your analytics tool use different rules.** Meta credits its own ads within its windows, whatever else the buyer clicked, so [both can claim the same order](doc:concepts/tracking/attribution-windows).
- **Only matched events can be attributed.**[^7] Better [match quality](doc:meta-ads/setup/match-quality) can raise attributed conversions without any change in sales.

To test what ads truly cause, Meta has conversion lift studies, which compare a random group that sees the ads with one that does not. Access is limited: Meta says to ask your representative.[^8] Since 2025 Meta also offers **incremental attribution**, which optimizes for and reports the conversions it estimates the ads caused.[^9]
