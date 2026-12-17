---
title: X Ads
summary: The ad platform of X, formerly Twitter; you measure results with the X Pixel on your site and the Conversion API from your server, both tied to events you create in Events Manager.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.x.com/x-ads-api/measurement/web-conversions
  - https://docs.x.com/x-ads-api/measurement/gtm-server-side
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
  - https://help.x.com/en/business-and-advertising/conversion-tracking-for-websites
  - https://www.nbcnews.com/business/business-news/elon-musks-spacex-acquires-xai-rcna257121
---

X Ads, sold at ads.x.com, places promoted posts and other ads in the X timeline, search and profiles. Twitter launched it as Promoted Tweets in 2010; the company was renamed X in 2023 and is now part of SpaceX. See the [timeline](doc:x-ads/history/timeline).

## How measurement works

1. You add an **X Pixel** event source in Events Manager. Its ID is the pixel ID.
2. The pixel's base code loads `uwt.js` from `static.ads-twitter.com` on every page. The file name is left over from its old name, the universal website tag.
3. For each result you want to count, you create an **event** in Events Manager. Each event has an ID like `tw-xxxxx-yyyyy`, and your page calls `twq('event', 'tw-xxxxx-yyyyy', {...})` when it happens.
4. Ad clicks arrive with `twclid` in the URL. The pixel and the [Conversion API](doc:x-ads/setup/server-side) pass it back so X can tie the conversion to the click.
5. X credits conversions within the event's post-engagement and post-view [windows](doc:x-ads/use/attribution).

## Who it suits

- Brands whose audience follows news, sport, finance, technology or live events on X.
- Advertisers who want to target by conversation: keywords, followers of particular accounts, or event moments.
- Teams already running Meta or TikTok conversion tracking; the model is similar.

## When to use something else

- **Brand safety is a hard requirement.** Check X's current brand-safety and adjacency controls against your policy before you buy; we have not reviewed them here.
- **You need B2B targeting by job title.** X has no employer or seniority data.
- **You need a mature server integration with little effort.** The Conversion API needs an X developer account and Ads API access, which is more paperwork than most ad platforms ask.

## Costs

The pixel, Events Manager and Conversion API are free. Ads are bought by auction. We did not find a published minimum budget. API access needs an X developer account; X sells developer subscription plans, which are separate from ad spend.

Start with [account structure](doc:x-ads/admin/account-structure), then [install the pixel](doc:x-ads/setup/install).
