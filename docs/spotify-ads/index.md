---
title: Spotify Ads
summary: Spotify's self-serve ad platform, Spotify Ads Manager (formerly Ad Studio), for audio, video and podcast ads; website results come from the Spotify Pixel and the Conversions API.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.spotify.com/en-US/news-and-insights/introducing-spotify-ads-manager/
  - https://adshelp.spotify.com/s/article/About-the-Spotify-Pixel-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-FAQs-US?language=en_US
  - https://adshelp.spotify.com/s/article/Attribution-Methodology-US?language=en_US
  - https://adshelp.spotify.com/s/article/Setting-your-budget-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Conversions-API-US
  - https://newsroom.spotify.com/2022-02-16/spotify-acquires-podsights-and-chartable-to-advance-podcast-measurement-for-advertisers-and-insights-for-publishers/
---

Spotify Ads Manager is where advertisers buy ads on Spotify themselves: audio ads between songs, video ads, and ads in podcasts. It was called Spotify Ad Studio from 2017 until July 2024. This book covers the self-serve side and its measurement.

## What it costs

In the US the smallest average daily budget is [[fact:spotify-ads#min_daily_budget]], and the smallest lifetime budget is [[fact:spotify-ads#min_lifetime_budget]] in local currency. A day's spend can reach twice the daily average, and a month's is capped at 30.4 times it.

## How measurement works

Many Spotify ads are audio, heard rather than clicked, so measurement links a later visit to your site with an earlier ad exposure.

| Method | Runs | Notes |
|---|---|---|
| [Spotify Pixel](doc:spotify-ads/setup/install) | In the browser | JavaScript only; image pixels are not supported |
| [Conversions API](doc:spotify-ads/setup/server-side) | Server to server | Web, app and offline events. In beta |
| Third-party partners | Varies | For example mobile measurement partners for apps |

Spotify credits a conversion to the most recent qualifying ad exposure in the previous 30 days. See [attribution](doc:spotify-ads/use/attribution).

## Who it suits

- Brands that want audio or podcast reach with a small budget and no sales contact.
- Advertisers who can install a JavaScript pixel, or send server events, to measure site visits and sales.

## When to use something else

- **You need click-based proof.** Audio ads seldom produce clicks; results rely on exposure matching, which your analytics tool cannot see.
- **You cannot install JavaScript.** Ads Manager does not accept image pixels.
- **You want to measure past campaigns.** The pixel cannot collect data retroactively. Install it one to two weeks before launch.

## What surprises people

- Ads Manager shows that events arrive. It cannot tell you whether they carry the right values.
- Custom events cannot be renamed while in beta; they appear as "Custom Event 1" to "Custom Event 5".
- Older pixels created in **Spotify Ad Analytics** (formerly Podsights) can be connected to Ads Manager rather than replaced.

Start with [account structure](doc:spotify-ads/admin/account-structure), then [install the pixel](doc:spotify-ads/setup/install).
