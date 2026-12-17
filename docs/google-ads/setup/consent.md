---
title: Consent
summary: What each consent mode signal does to Google Ads conversions, remarketing and modeling, and what is lost when a visitor refuses.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/13802165
  - https://support.google.com/google-ads/answer/10548233
  - https://support.google.com/analytics/answer/17016975
  - https://developers.google.com/tag-platform/security/concepts/consent-mode
order: 4
---

Google Ads reads the same consent mode signals as every Google tag. How to set them, basic against advanced mode, and the default-then-update code are on [Google Analytics: consent](doc:google-analytics/setup/consent) and, for Tag Manager, [Google Tag Manager: consent](doc:google-tag-manager/setup/consent). This page covers what they do to Ads.

## What each signal does to Ads

| Signal denied | Effect in Google Ads |
|---|---|
| `ad_storage` | No new advertising cookies are written and existing ones are not read. The conversion is sent as a cookieless ping, so it cannot be tied to the click directly |
| `ad_user_data` | No personal data is sent for advertising: no [enhanced conversions](doc:google-ads/setup/enhanced-conversions), no `user_id`. Bidding on GA4-imported conversions is limited |
| `ad_personalization` | Visitors are not added to remarketing lists in Google Ads, Display & Video 360 or Search Ads 360 |

Personalized ads need both `ad_user_data` and `ad_personalization` granted. Google's consent setup guide is written for traffic from the European Economic Area, where Google requires these signals; check with your privacy lead whether the UK, Switzerland or US states also apply to you.

From March 2024, EEA sites still on the first version of consent mode had `ad_storage` copied into `ad_user_data` automatically. That keeps measurement working but can switch off remarketing in ways you did not intend. Send all four signals explicitly.

## GA4 links follow Ads consent

Since June 15, 2026, consent mode is the single control over whether Google Analytics data collected by the tag is used for advertising. The Google signals switch in GA4 no longer decides it. Google has said that later in 2026, `ad_personalization` will also decide whether linked GA4 audiences can be used in Ads; it had not given a date when this page was checked.

## Modeled conversions

When `ad_storage` is denied, Google uses the cookieless pings to estimate the conversions it could not observe. Modeled conversions are mixed into the **Conversions** and **Conversion value** columns alongside observed ones, and bidding uses them.

- Your account needs about 700 ad clicks over 7 days for each country and domain grouping. Smaller accounts get no modeling for that slice, and refusals simply disappear.
- If you use basic mode, or block the cookieless pings, Google says modeling may still run but cannot be calibrated to your site, so it is less accurate.
- Google says people who consent are typically two to five times more likely to convert than those who do not. Do not judge modeling by assuming the two groups behave alike.

The trade-off is a policy question, not a technical one. Advanced mode gives Ads fuller data; basic mode sends nothing before consent.
