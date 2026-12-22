---
title: Spotify Ads
summary: 'Spotify''s self-serve ad platform, Spotify Ads Manager (formerly Ad Studio), sells audio, video and display ads by auction or at a fixed price; website results come from the Spotify Pixel and the Conversions API.'
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.spotify.com/en-US/news-and-insights/introducing-spotify-ads-manager/
    quotes:
      - 'Since 2017, advertisers of all sizes have been able to set up and run their own campaigns via our self-serve advertising platform, Spotify Ad Studio'
      - 'a full rebrand, now called Spotify Ads Manager'
      - 'You can also connect an existing pixel created in Spotify Ad Analytics to your Ads Manager account'
  - url: https://help.adanalytics.spotify.com/about-spotify-ads-manager
    quotes:
      - 'Build an audio or video ad campaign in minutes'
      - 'Reach listeners across music, podcasts, or both'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'New display format is now available'
      - 'The minimum allowed lifetime budget is now ~$250 regardless of targeted country'
      - 'Reserved buying lets you purchase ad inventory at a fixed price per 1,000 impressions, as opposed to auction-based bidding where prices fluctuate'
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'tagless attribution tool that enables you to directly pass online and offline conversion events to Spotify'
      - 'The number of purchase events attributed to your ads within a 30-day window'
      - 'This data is provided to Spotify by your mobile measurement provider'
      - 'Custom events are defined by the user when setting up and connecting the data source to Spotify and can''t be renamed'
  - url: https://help.adanalytics.spotify.com/reporting-in-ads-manager
    quotes:
      - 'A conversion is defined as an event counted when a listener is exposed to your ad on Spotify'
  - url: https://help.adanalytics.spotify.com/about-the-spotify-pixel
    quotes:
      - 'piece of JavaScript code placed on a website that allows you to analyze the actions that listeners took after hearing or seeing your ad'
  - url: https://help.adanalytics.spotify.com/ads-manager-frequently-asked-questions
    quotes:
      - 'The pixel in Ads Manager can only be enabled on new campaigns. It cannot measure campaigns that have ended or are currently in-flight.'
  - url: https://help.adanalytics.spotify.com/about-spotify-ad-analytics-frequently-asked-questions
    quotes:
      - 'Your pixel should be installed at least two weeks before the start of a campaign'
      - 'Data cannot be collected retroactively.'
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 'window.location.search).get("spclid")'
---

Spotify Ads Manager is where advertisers buy ads on Spotify themselves. It opened in 2017 as Spotify Ad Studio and was renamed in 2024.[^1] It sells audio and video ads that run in music, podcasts or both,[^2] and display ads.[^3]

Most buying is by auction. Reserved buying, at a fixed price per 1,000 impressions, is also available.[^3] A lifetime budget starts at [[fact:spotify-ads#min_lifetime_budget]].[^3] [Account structure and budgets](doc:spotify-ads/admin/account-structure) has the rest of the budget rules.

## How measurement works

Many Spotify ads are heard, not clicked. Ads Manager therefore counts a conversion when someone was exposed to the ad and later acts on your site.[^5]

| Method | Runs | Use it for |
|---|---|---|
| [Spotify Pixel](doc:spotify-ads/setup/install) | In the browser, as JavaScript[^6] | Page views, leads, carts and purchases on a website |
| [Conversions API](doc:spotify-ads/setup/server-side) | Server to server | Online and offline events[^4] |
| Mobile measurement partners | In your app | App installs, reported by a partner such as AppsFlyer or Kochava, or by Apple's SKAdNetwork[^4] |

Conversions are credited within a [30-day window](doc:spotify-ads/use/attribution).[^4]

## Who it suits

It suits a brand that wants audio or podcast reach on a small budget without a sales contact, and that can install a script or send server events to see the results.

Choose something else if you need click-based proof. The pixel does read a click ID, `spclid`, from the landing page address.[^9] But a listener who hears an ad and types your address later leaves no trace of Spotify in your analytics tool.

## What to know before the first campaign

- **Install the pixel early.** Spotify asks for at least two weeks before launch, and it cannot collect data for the past.[^8]
- **Turn measurement on when you create the campaign.** Spotify's FAQ says the pixel can only be enabled on new campaigns, not on ones that are running or finished.[^7]
- **Write down what each custom event means.** They are called Custom Event 1 to 5 and cannot be renamed.[^4]
- **Keep an old pixel.** One made in Spotify Ad Analytics, formerly Podsights, can be connected to Ads Manager.[^1]

Start with [account structure](doc:spotify-ads/admin/account-structure), then [install the pixel](doc:spotify-ads/setup/install).
