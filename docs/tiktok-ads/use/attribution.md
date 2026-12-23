---
title: Attribution and click IDs
summary: TikTok credits a conversion to an ad clicked up to 28 days before or viewed up to 7 days before, depending on the window you choose. It is set per ad group and fixed once published. The ttclid parameter carries the click to your site.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
    quotes:
      - 'Click through attribution: Select 1 day, 7 day, 14 day, 28 day.'
      - 'View through attribution: Select Off, 1 day, 7 day'
      - 'In the Attribution settings section, click the edit icon.'
      - 'Every: AEO for purchase event and VBO.'
      - 'Once: Install +AEO for non-purchase optimization.'
      - 'Attribution settings cannot be changed once the ad group has been published.'
  - url: https://ads.tiktok.com/resources/help/article/about-engaged-view-through-attribution
    quotes:
      - 'when a user watches at least 6 seconds of the ad or the full duration for videos shorter than 6 seconds before converting'
      - 'App promotion Lead generation Sales'
      - 'EVTA conversions are included in the Conversions column'
      - 'You can break down conversions into View-Through Attribution (VTA), Click-Through Attribution(CTA), and EVTA'
      - 'using custom columns in the Ads Manager reporting view'
      - 'The attribution window (for example, 1-day or 7-day) is customizable during campaign setup'
  - url: https://ads.tiktok.com/resources/help/article/about-the-attribution-window-on-tiktok-ads-manager
    quotes:
      - 'After you transition to TikTok''s Self-Attributing Network'
      - 'CTA: 1 day or 7 day'
      - 'EVTA: 1 day or 7 day'
      - 'VTA: off or 1 day'
  - url: https://ads.tiktok.com/help/article/attribution-overview
    quotes:
      - 'When a user clicks on a TikTok ad and then completes the desired conversion actions'
      - 'When a user views and doesn''t click on a TikTok ad, but then completes the desired conversion action'
      - 'Every conversion is attributed only to one touch point such as click, view, or engaged view.'
  - url: https://github.com/tiktok/gtm-template-eapi/blob/main/template.js
    quotes:
      - 'const locationData = getDataFromUrl(eventData.page_location); if (locationData.ttclid) { return decodeUriComponent(locationData.ttclid); }'
      - 'if (ttclid) user.ttclid = ttclid;'
      - '"max-age": 2592000, // 30 days'
  - url: https://segment.com/docs/connections/destinations/catalog/tiktok-conversions/
    quotes:
      - 'The value of the ttclid used to match website visitor events with TikTok ads. The ttclid is valid for 7 days.'
      - 'TikTok maintains this integration.'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'eM(e8,o),this.ttclidCookieValue=o'
      - 'void 0===n&&(n=new Date(X()+864e5).toUTCString())'
      - 'position:"setCookieToHighestDomain"'
order: 1
---

## Windows

| Window | Options | Counts |
|---|---|---|
| Click-through[^1] | 1, 7, 14 or 28 days | People who clicked the ad |
| View-through[^1] | Off, 1 or 7 days | People who saw it and did not click |
| Engaged view-through[^2] | For example 1 or 7 days, set when you create the campaign | People who watched at least 6 seconds, or the whole video if it is shorter |

App campaigns that use TikTok's Self-Attributing Network have a shorter menu: 1 or 7 days for clicks and engaged views, and off or 1 day for views.[^3] The definitions of click-through and view-through come from TikTok's page on app attribution.[^4]

Set them in the ad group, under **Bidding and Optimization**, with the edit icon beside **Attribution settings**. They are fixed once the ad group is published, and a different window means a new ad group.[^1] Decide before launch, and use the same window in ad groups you want to compare.

**Event count** in the same place decides whether one person who converts several times counts as **Every** conversion or **Once**. TikTok lists Every for ad groups that optimize for purchases or value, and Once for installs and other events.[^1]

## Why TikTok reports more than your analytics

Your analytics tool usually credits the last click, from any source. TikTok's Conversions column also counts people who only saw the ad and bought later.[^2] It cannot know that Meta or Google claims the same sale, so adding the platforms together gives more sales than you made. [Attribution windows](doc:concepts/tracking/attribution-windows) explains the general problem.

To compare fairly, split TikTok's number first. Custom columns in Ads Manager separate click-through, view-through and engaged view-through.[^2] Set the click-through figure against your analytics, and read the rest as TikTok's estimate of its influence.

## The click ID

The landing page address of an ad click carries `ttclid=...`, which TikTok's server-side template reads from the page URL. The Events API accepts it as `user.ttclid`,[^5] and TikTok uses it to match visitors to ads.[^6]

It is easy to lose:

- **Redirects.** A short link or a country redirect may drop the parameter. Test your ad links before launch.
- **Time.** In the pixel script we read, the `ttclid` cookie is set for one day.[^7] TikTok's server-side template for Google Tag Manager keeps it for 30 days,[^5] and the Segment integration that TikTok maintains says the ID is valid for 7.[^6]
- **A checkout on another domain.** The pixel sets its cookie for your whole domain, subdomains included,[^7] but no further. Pass the value along yourself, or send the purchase from your server.

When the click ID is gone, TikTok can still match on [customer details](doc:tiktok-ads/setup/advanced-matching) or its browser cookie. That matters most with a 14 or 28 day window, which outlasts every one of the lifetimes above except the 30-day cookie.
