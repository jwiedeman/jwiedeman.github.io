---
title: "Attribution windows"
group: "Identity and attribution"
order: 2
terms: ["attribution window", "attribution windows"]
summary: "How long after an ad a sale can still be credited to it, why each platform's answer differs, and why the browser often forgets the visitor before the window closes."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "A conversion window, also known as a lookback window, is the timeframe for when conversions are attributed to a LinkedIn ad."
      - "we recommend a 90-day click, 90-day view window, which is the default in Campaign Manager"
  - url: https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
    quotes:
      - "Click through attribution: Select 1 day, 7 day, 14 day, 28 day."
      - "View through attribution: Select Off, 1 day, 7 day"
      - "Attribution settings cannot be changed once the ad group has been published."
  - url: https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/
    quotes:
      - "7-day view (7d_view) and 28-day view (28d_view) attribution windows will no longer be returned"
      - "attribution windows like 1-day click, 7-day click, 28-day click, 1-day engaged view, and 1-day view will continue to be available"
      - "beginning on January 12, 2026"
  - url: https://developers.google.com/google-ads/api/docs/conversions/getting-started
    quotes:
      - "click-through lookback window in days (1 to 90 for most types; 1 to 60 for call types)"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
      - "ITP detects such link decoration and caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours."
      - "caps the expiry of any cookies set in the HTTP response to 7 days"
  - url: https://developers.google.com/google-ads/api/fields/v25/metrics
    quotes:
      - "metrics.all_conversions_by_conversion_date"
      - "the values in date column means the conversion date"
  - url: https://developers.google.com/google-ads/api/docs/conversions/upload-offline
    quotes:
      - "conversions report on the original click's impression date"
---

An attribution window, also called a lookback window, is the time after an ad interaction in which a conversion can still be credited to that ad.[^1] Outside it, the sale still happened, but the platform does not count it. Click windows and view windows are set separately, and a view window credits people who saw the ad and never clicked.

## The same sale under different rules

Someone sees a LinkedIn ad on day 1, clicks a TikTok ad on day 10 and buys on day 20.

| Platform | Click windows | View windows | Counts the sale? |
|---|---|---|---|
| LinkedIn | 90 days by default for most conversions[^1] | 90 days by default for most conversions[^1] | Yes, from the view |
| TikTok | 1, 7, 14 or 28 days[^2] | Off, 1 or 7 days[^2] | Only if the click window is 14 or 28 days |

Your analytics tool may credit neither, if the buyer came back through a search. None of the three is wrong. It also means platform totals cannot be added together: with wide windows, two platforms can each claim the whole sale.

Google Ads allows click windows of 1 to 90 days for most conversion types.[^4] In January 2026 Meta stopped returning 7-day and 28-day view results through its reporting API, leaving 1-day view as the longest,[^3] so older reports that used the longer views cannot be repeated.

Defaults and menus are on each platform's own page: [Google Ads](doc:google-ads/use/attribution), [Meta](doc:meta-ads/use/attribution), [LinkedIn](doc:linkedin-ads/use/attribution), [TikTok](doc:tiktok-ads/use/attribution), [Microsoft](doc:microsoft-advertising/use/attribution), [Google Analytics](doc:google-analytics/use/attribution).

## The browser may forget first

A window is a rule in the platform's database. It only helps if the platform can still recognize the buyer, and that often depends on a cookie your site set when the ad was clicked. Safari shortens those:

| Cookie | Lifetime in Safari |
|---|---|
| Written by JavaScript | Deleted after 7 days without a click, tap or keystroke on the site[^5] |
| Written by JavaScript, when Safari detects a tracking click ID in the landing page address | 24 hours[^5] |
| Set by a server that Safari judges to be a third party in disguise | 7 days[^5] |

So a 90-day window can act like a 1-day or 7-day window for Safari visitors who do not come back in between. Widening the setting will not recover them. Matching on a [hashed email](doc:concepts/tracking/enhanced-conversions) or uploading the [offline sale](doc:concepts/tracking/offline-tracking) with a stored click ID can.

## Choose a window

Measure how long your customers take: from your order or CRM data, take the days between first ad click and purchase, and pick a window that covers most of them. A mattress and a phone case should not share one.

- **Keep view windows short, or read them separately.** The larger your ad's audience, the more buyers will have seen it by chance.
- **Use the same windows when comparing platforms.** Set both to 7-day click and view off, for example, before deciding which one performs better.
- **Decide before launch.** TikTok locks the setting once the ad group is published.[^2]
- **Write down the date of any change.** A shorter window lowers reported conversions the same week, and it will look like a failing campaign.

## Conversions that land on an earlier date

Check which date a report uses. Google Ads reports an uploaded sale on the date of the original click's impression, not the date of the upload,[^7] and has separate columns that count by conversion date.[^6] With ad dates, last week usually looks worse than it will in a month, since late buyers are still being added to it. Wait for the window to close, or at least for your usual buying delay, before judging a campaign.
