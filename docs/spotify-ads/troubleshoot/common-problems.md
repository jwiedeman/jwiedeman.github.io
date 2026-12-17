---
title: Common problems
summary: Why the Spotify Pixel shows no events, too many or too few, and why Spotify's conversion counts differ from your analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/Troubleshooting-the-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/s/article/Install-and-Verify-the-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-FAQs-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-Consent-Mode-US?language=en_US
  - https://adshelp.spotify.com/s/article/Attribution-Methodology-US?language=en_US
order: 1
---

Ads Manager's **Events** screen tells you whether events arrive. It cannot tell you whether they carry the right values; check that yourself.

## No events at all

| Cause | Fix |
|---|---|
| Too soon | Wait 20 minutes |
| The code on the site differs from the code in Ads Manager | Copy it again from the dataset |
| Installed both in GTM and on the page | Keep one |
| Content Security Policy blocks it | Allow the [pixel's domains](doc:spotify-ads/setup/install#content-security-policy) |
| Consent mode left at `pending` | Make sure your banner calls `spdt('consent', 'granted')` on every page |
| Not installed on this page | Search the page for `spdt` in developer tools. This does not find tags loaded by a tag manager |

## The pixel loads but one event never appears

The event code is missing from the page where the action happens, or its trigger never fires. Walk through the action yourself and watch the Events table.

## Counts are too high or too low

Compare a day's events with your own analytics.

- **Too low:** the base code is missing from some pages or templates, or visitors refused consent.
- **Too high:** an event fires twice, for example on page reload or from two installs.

## Revenue, AOV or ROAS are empty

`value` and `currency` must both be sent on the purchase or lead event.

## Spotify reports more conversions than analytics

Spotify credits conversions to ad exposure in the last 30 days, whether or not anyone clicked. Analytics only sees visits that arrive with a click or tagged link. See [attribution](doc:spotify-ads/use/attribution).

## Old Podsights or Ad Analytics code

Pixels created in Spotify Ad Analytics can be connected to Ads Manager. Their cookie may be called `pdst` rather than `__spdt`. Do not add a second pixel beside an old one without deciding which dataset your campaigns use.
