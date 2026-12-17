---
title: Attribution
summary: For campaigns starting on or after December 3, 2024, Spotify credits each conversion to the most recent qualifying ad exposure in the previous 30 days; older campaigns used a 14-day window after the ad was heard.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/Attribution-Methodology-US?language=en_US
  - https://adshelp.spotify.com/s/article/conversion-window-US?language=en_US
  - https://developer.spotify.com/documentation/ads-api/guides
  - https://adshelp.spotify.com/s/article/Install-and-Verify-the-Spotify-Pixel-US?language=en_US
order: 1
---

Spotify uses a **last-touch** model with a **30-day** window. When someone converts, Spotify looks back 30 days for qualifying exposures to your ads and gives all the credit to the most recent one. A conversion counts for one campaign only, never several.

Neither Spotify article offers a way to change the window.

## Two windows in the help center

The current methodology, which Spotify's developer docs date to campaigns starting on or after **December 3, 2024**, uses 30 days. A separate help article still describes a fixed 14-day window "after a person heard the ad", and the help center keeps a "legacy" attribution article too. We read the 14-day figure as belonging to older campaigns; Spotify does not say so explicitly. Check the start date of any campaign before comparing results across that boundary.

## Exposure, not clicks

Many Spotify ads are audio, so attribution is based on someone being exposed to the ad, not on a click. Your web analytics tool sees only the visits that arrive with a click or a tagged link, so it will credit Spotify with far fewer conversions than Ads Manager does.

## Podcast ads off Spotify

Reserved podcast ads can also run in other podcast apps. Exposures on Spotify can be matched to the person; exposures in other apps may be matched only at household level. Spotify's first-party attribution for these campaigns covers ad sets targeted to the US, Canada, Australia and Japan.

## Attributed and unattributed events

The Events screen shows every event your site sends, attributed or not. Campaign reports show only attributed conversions. Do not compare the two numbers as if they measured the same thing.

## Revenue metrics

Attributed revenue, average order value and return on ad spend need `value` and `currency` on the purchase or lead event. See [track events](doc:spotify-ads/setup/track-events#revenue).
