---
title: Timeline
summary: From AdWords in 2000 to the Google Ads rename in 2018 and the measurement changes of 2021 to 2026 that still affect setups today.
status: reviewed
checked: 2026-12-16
sources:
  - https://searchengineland.com/google-adwords-turns-15-a-look-back-at-the-origins-of-a-60-billion-business-234579
  - https://support.google.com/google-ads/answer/9028765
  - https://blog.google/technology/ads/new-advertising-brands/
  - https://support.google.com/google-ads/answer/10417364
  - https://ads-developers.googleblog.com/2022/05/adwords-api-has-officially-sunset.html
  - https://support.google.com/google-ads/answer/13427716
  - https://support.google.com/google-ads/answer/13802165
  - https://support.google.com/google-ads/answer/13258081
  - https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion
  - https://support.google.com/analytics/answer/17016975
  - https://developers.google.com/ads/blog/posts/2026/06/multi-party-approvals-in-google-ads-api
  - https://support.google.com/tagmanager/answer/17079602
order: 1
---

| Date | Change |
|---|---|
| Oct 23, 2000 | Google launches AdWords, a self-service program for text ads beside search results, after a short beta |
| Jun 27, 2018 | Google announces that AdWords will become Google Ads, alongside Google Marketing Platform and Google Ad Manager |
| Jul 24, 2018 | The rename takes effect. The address moves from `adwords.google.com` to `ads.google.com` |
| Mar 2021 | `wbraid` added for iOS app-to-web clicks |
| Apr 26, 2021 | Apple's App Tracking Transparency takes effect; some iOS clicks stop carrying `gclid` |
| May 2021 | `gbraid` added for iOS web-to-app clicks |
| Apr 27, 2022 | The old AdWords API shuts down in favor of the Google Ads API. Requests failed in part until the end of May 2022, then completely |
| Jun 2023 | First click, linear, time decay and position-based attribution can no longer be chosen for new actions |
| Sep 2023 | Remaining actions on those models move to data-driven attribution |
| Mar 2024 | Consent mode v2 signals `ad_user_data` and `ad_personalization` take effect for EEA traffic. Sites still on the old version have `ad_storage` copied into `ad_user_data` |
| Apr 7, 2025 | Customer Match memberships capped at 540 days |
| Apr 2026 | Enhanced conversions for web and for leads merged into one setting |
| Jun 15, 2026 | Google Ads API closes offline conversion import to new users; the Data Manager API takes over. Consent mode becomes the only control on whether GA4 data is used for ads |
| Jul 27, 2026 | Multi-party approval for user changes starts rolling out to the Google Ads API |
| Aug 2026 | Google announces that Google tags, including `AW-` tags, become Tag Manager containers, and new snippets drop `gtag('config')` |

Trade press of the time disagrees on whether the first AdWords ads were priced per impression or per click, so we leave it out.
