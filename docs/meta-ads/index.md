---
title: Meta Ads
summary: Meta's auction-based advertising across Facebook, Instagram, Messenger, Threads and the Audience Network, measured with the Meta Pixel in the browser and the Conversions API from your server.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.facebook.com/docs/meta-pixel/get-started/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
  - https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices/
  - https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/about-business-portfolios
  - https://about.fb.com/news/2007/11/facebook-unveils-facebook-ads/
---

Meta Ads is the system for buying ads on Facebook, Instagram, Messenger, Threads and the Audience Network of partner apps. You set a budget and a goal, ads are priced in an auction, and there is no published rate card or minimum contract. Ads Manager is where campaigns are built; Events Manager is where the data from your website arrives.

For a website, the work is measurement. Meta optimizes delivery toward the events you send it, so a purchase it never hears about is a purchase it cannot find more of.

## How measurement works

1. Your business portfolio owns an ad account and a **dataset** (the asset older screens call a pixel). The dataset has a numeric ID.
2. The **Meta Pixel**, a JavaScript snippet, loads on every page. It sets a first-party cookie, `_fbp`, and sends a `PageView`, plus any events you add, such as `Purchase`.
3. The **Conversions API** sends the same events from your server to `graph.facebook.com`. It survives ad blockers and browser limits that stop the pixel.
4. When both send the same order, a shared **event ID** lets Meta keep one copy.
5. Meta matches each event to a Facebook or Instagram account using cookies, the click ID `fbclid`, and hashed contact details. Unmatched events can be counted but not attributed or used for optimization.

## Words you will meet

| Word | Meaning |
|---|---|
| Business portfolio | The container for ad accounts, Pages, datasets and people. Formerly Business Manager |
| Dataset | The ID that receives web, app and offline events. The pixel sends to it |
| Standard event | One of Meta's 17 predefined events, such as `Lead` or `Purchase` |
| Custom conversion | A rule in Events Manager that turns a URL or event into a conversion |
| Event Match Quality | A score from 1 to 10 for how well server events can be matched to people |
| Attribution setting | The click and view windows a conversion must fall into to be credited |

## Who it suits

- Consumer businesses whose customers use Facebook or Instagram.
- Online shops with a product catalog, which can run catalog ads from the same events.
- Teams that can add a server integration, or whose platform has one built in.

## When to use something else

- **You cannot share visitor data with Meta.** The pixel sends page addresses, button data and cookies to Meta by default. If policy or law rules that out, Meta Ads can still run, but measured only by clicks.
- **You are in health, finance or another sensitive category.** Meta restricts what such advertisers may send, and may block lower-funnel events entirely. See [consent and restricted data](doc:meta-ads/setup/consent).
- **You need numbers that match your books.** Meta reports modeled and view-through conversions within its own windows. It will not match your shop or your analytics tool.

Start with [a plan](doc:meta-ads/setup/plan), then [install the pixel](doc:meta-ads/setup/install).
