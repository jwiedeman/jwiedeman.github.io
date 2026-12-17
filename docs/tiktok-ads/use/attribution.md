---
title: Attribution and click IDs
summary: TikTok credits a conversion to an ad clicked within 1 to 28 days or viewed within up to 7 days, set per ad group and fixed once it is published; the ttclid click ID carries the click to your site.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
  - https://ads.tiktok.com/resources/help/article/about-the-attribution-window-on-tiktok-ads-manager
  - https://ads.tiktok.com/resources/help/article/about-engaged-view-through-attribution
  - https://ads.tiktok.com/help/article/tiktok-click-id
  - https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel
order: 1
---

## Windows

| Window | Options | Default for web |
|---|---|---|
| Click-through | 1, 7, 14 or 28 days | 7 days |
| View-through | Off, 1 or 7 days | 1 day |
| Engaged view-through | Watched at least 6 seconds (or the whole ad if shorter) | Mainly for app campaigns |

The windows are set on the ad group. Once the ad group is published they cannot be changed; you have to create a new one. TikTok's two help pages disagree on the options offered for web (one lists only 1 or 7 day click and off or 1 day view), so check the choices shown in your own account.

**Event count** decides whether one person converting several times counts as **Every** conversion or **Once**. Purchases and value-based bidding use Every.

## Why TikTok reports more than your analytics

Your analytics tool usually credits the last click from any source. TikTok credits its own ads, including people who only watched one and bought within the view window. The same sale can be claimed by TikTok, Meta and Google at once. Compare TikTok's click-through numbers with your analytics, and treat view-through as TikTok's estimate of influence.

## The click ID

When someone clicks an ad, TikTok appends `ttclid=...` to the landing page URL. The pixel stores it in the first-party `ttclid` cookie, which lasts [[fact:tiktok-ads#cookie_lifetime]]. The Events API accepts it as `user.ttclid`.

Things that lose it:

- Redirects that drop query parameters, for example from a short link or a country redirect.
- Turning first-party cookies off in the pixel settings.
- A landing page on another domain than the checkout. The cookie is per domain, so pass the value along yourself or send the purchase from your server with the stored `ttclid`.

You cannot edit the landing URL of a running ad, so test redirects before launch.
