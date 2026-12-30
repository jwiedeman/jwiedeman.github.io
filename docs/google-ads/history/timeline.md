---
title: Timeline
summary: From AdWords in 2000 to the Google Ads rename in 2018 and the measurement changes of 2021 to 2026 that still affect setups today.
status: proven
checked: 2026-12-23
sources:
  - url: https://googlepress.blogspot.com/2000/10/google-launches-self-service.html
    quotes:
      - "October 23, 2000"
      - "today announced the immediate availability of AdWords(TM)"
      - "Since the beta debut of AdWords earlier this month"
      - "Google's quick-loading AdWords text ads appear to the right of the Google search results"
      - "CPMs from $15 or 1.5 cents an impression, $12 or 1.2 cents an impression, and $10 or 1 cent an impression, for the top, middle, and bottom ad unit positions"
  - url: https://blog.google/technology/ads/new-advertising-brands/
    quotes:
      - "Jun 27, 2018"
      - "today we are introducing simpler brands and solutions for our advertising products: Google Ads, Google Marketing Platform, and Google Ad Manager"
  - url: https://support.google.com/google-ads/answer/9028765
    quotes:
      - "On July 24th, 2018, Google AdWords became Google Ads."
      - "The URL you use to access your account changed from adwords.google.com to ads.google.com"
  - url: https://support.google.com/google-ads/answer/10417364
    quotes:
      - "Since Apple's ATT policies took effect on April 26, 2021, we no longer send the Google Click Identifier (GCLID) for iOS 14 traffic coming from ads on a handful of Google apps."
      - "In March 2021, we introduced a new URL parameter to help comply with Apple's policies"
      - "This new parameter, &wbraid={WBRAID}, will help you attribute conversions back to your ad campaigns"
      - "In May 2021, Google introduced a new URL parameter"
      - "gbraid is the new parameter that can help you measure app conversions driven by ad campaigns on iOS."
  - url: https://support.google.com/google-ads/answer/10548233
    quotes:
      - "Starting April 2021, conversion modeling for consent mode will be available in Google Ads"
  - url: https://ads-developers.googleblog.com/2022/05/adwords-api-has-officially-sunset.html
    quotes:
      - "June 1, 2022 50% errors"
      - "Starting July 31, 2022 all requests to the AdWords API will fail."
      - "you need to upgrade to the Google Ads API now"
  - url: https://support.google.com/google-ads/answer/13427716
    quotes:
      - "Starting in June 2023, we'll remove the ability to select first click, linear, time decay, and position-based attribution models"
      - "starting in September 2023, we'll switch any conversion actions still using these models to data-driven attribution"
  - url: https://support.google.com/analytics/answer/14275483
    quotes:
      - "you take no action, only end users outside the EEA will be included in audiences used by your linked advertising products starting early March, 2024"
      - "If you are using Analytics data with a Google service, such as Google Ads"
  - url: https://developers.google.com/ads/blog/posts/2025/02/update-to-customer-match-membership
    quotes:
      - "Starting on April 7, 2025, a new maximum membership duration of 540 days will gradually roll out for Customer Match lists"
  - url: https://developers.google.com/ads/blog/posts/2026/02/minimum-budget-requirement-for-demand
    quotes:
      - "Starting on April 1st, 2026, the Google Ads API will begin enforcing a minimum daily budget of 5 USD, or the equivalent in local currency, for all Demand Gen campaigns."
  - url: https://support.google.com/google-ads/answer/13258081
    quotes:
      - "As of April 2026, enhanced conversions for web and leads have been combined into a single setting."
  - url: https://developers.google.com/ads/blog/posts/2026/05/new-data-retention-policy-for-google
    quotes:
      - "Starting June 1, 2026, Google Ads and related measurement APIs will transition to a 37-month data retention policy for granular performance statistics (daily, hourly, and weekly)."
  - url: https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion
    quotes:
      - "Starting on June 15, 2026, the Google Ads API will no longer accept new adopters of offline conversion imports"
      - "Data Manager API is now the primary API for importing offline conversions"
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "starting June 15, 2026, Google Analytics will transition to using Consent Mode (within Google Ads) as the single control for data"
      - "Today, the collection of Google Ads cookies and IDs from the Google Analytics tag and SDK is controlled by both the Google Signals setting in Google Analytics and your Consent Mode Ads settings."
  - url: https://developers.google.com/ads/blog/posts/2026/06/multi-party-approvals-in-google-ads-api
    quotes:
      - "These important security updates will start rolling out starting on July 27, 2026"
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "August 20, 2026"
      - "Your Google tags will be upgraded to fully capable Google Tag Manager containers."
      - "they will not have the gtag config command"
  - url: https://googlepress.blogspot.com/2002/02/google-introduces-new-pricing-for.html
    quotes:
      - "February 20, 2002"
      - "including cost-per-click (CPC)-based pricing"
      - "AdWords Select ranking is determined by a combination of ad performance (click-thru rate) and how much an advertiser agrees to pay per click"
      - "is not automatically granted to the advertiser willing to pay the highest price"
order: 1
---

| Date | Change |
|---|---|
| Oct 23, 2000 | Google launches AdWords, a self-service program for text ads beside search results, after a beta that began the same month. Ads are priced per impression: $15, $12 or $10 per thousand, by position[^1] |
| Feb 20, 2002 | AdWords Select adds cost-per-click pricing. Ads are ranked by click-through rate combined with the bid, so the highest bidder does not automatically come first[^17] |
| Jun 27, 2018 | Google announces the Google Ads name, alongside Google Marketing Platform and Google Ad Manager[^2] |
| Jul 24, 2018 | AdWords becomes Google Ads. The address moves from `adwords.google.com` to `ads.google.com`[^3] |
| Mar 2021 | `wbraid` introduced to measure iOS clicks that carry no `gclid`[^4] |
| Apr 2021 | Conversion modeling for consent mode starts[^5] |
| Apr 26, 2021 | Apple's App Tracking Transparency takes effect. Clicks from ads in some Google iOS apps stop carrying `gclid`[^4] |
| May 2021 | `gbraid` introduced to measure app conversions from iOS ads[^4] |
| Jun 1 to Jul 31, 2022 | The old AdWords API is switched off in steps, from half of requests failing to all of them. The Google Ads API replaces it[^6] |
| Jun 2023 | First click, linear, time decay and position-based attribution can no longer be chosen for conversion actions that do not already use them[^7] |
| Sep 2023 | Google starts moving the remaining actions to data-driven attribution[^7] |
| Mar 2024 | Audiences that Google Analytics shares with Google Ads leave out people in the European Economic Area unless the site sends their consent[^8] |
| Apr 7, 2025 | Customer Match memberships capped at 540 days, rolled out gradually[^9] |
| Apr 1, 2026 | The API starts to enforce a minimum budget of $5 a day for Demand Gen campaigns[^10] |
| Apr 2026 | Enhanced conversions for web and for leads merged into one setting[^11] |
| Jun 1, 2026 | Daily, hourly and weekly statistics kept for only 37 months. See [limits](doc:google-ads/reference/limits#reporting-history)[^12] |
| Jun 15, 2026 | The Google Ads API closes offline conversion import to new users, in favor of the Data Manager API[^13] |
| Jun 15, 2026 | Google begins moving control of Google Ads cookie and ID collection from the combination of Google signals and consent mode to consent mode alone.[^14] |
| Jul 27, 2026 | Approval by a second administrator starts rolling out to user changes made through the API[^15] |
| Aug 20, 2026 | Google announces that Google tags become Tag Manager containers, and that new snippets have no `gtag('config')` command[^16] |

Dates from 2022 on are those Google announced. Where a rollout was gradual, your account may have changed later.

## Reading an older implementation guide

| If the guide assumes… | Check before following it |
|---|---|
| A new integration can upload offline conversions through the Google Ads API | [Available import methods](doc:google-ads/setup/server-side#ways-to-send) and the account's existing access |
| An API call sends an invitation immediately | [Second administrator approval](doc:google-ads/admin/add-users#when-a-second-admin-has-to-approve) and the request status |
| Every Google tag has a `config` line | [Which snippet is installed](doc:google-tag-manager/setup/install#which-id-goes-in-the-snippet) and whether Tag Manager already supplies the destination |
