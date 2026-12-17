---
title: Pinterest Ads
summary: Pinterest's self-serve advertising, bought in Ads Manager and measured with the Pinterest Tag on your site and the Conversions API from your server.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.pinterest.com/en/business/article/install-the-pinterest-tag
  - https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
  - https://developers.pinterest.com/docs/api-features/conversion-overview/
  - https://help.pinterest.com/en/business/article/getting-started-with-the-conversions-api
  - https://help.pinterest.com/en/business/article/business-manager-access-roles-and-permissions
---

Pinterest Ads promotes Pins to people browsing and searching on Pinterest. You need a Pinterest business account and an advertiser (ad) account; campaigns are built in Ads Manager and priced in an auction. Pinterest does not publish a rate card.

## How measurement works

1. Your ad account has one **Pinterest Tag**, identified by a tag ID. Pinterest says one tag per account is enough.
2. The tag's base code loads `core.js` from `s.pinimg.com` on every page and sends a page view. Event code on other pages sends actions such as `checkout` or `addtocart`.
3. When someone clicks an ad, Pinterest can add `epik` to the landing address; the tag keeps it in a first-party `_epik` cookie.
4. The **Conversions API** sends the same events from your server to `api.pinterest.com`. Pinterest recommends running both.
5. The same `event_id` on both copies lets Pinterest [count each event once](doc:pinterest-ads/setup/deduplication).
6. **Event Quality** in Ads Manager grades how well your events can be matched to Pinterest users.

## Who it suits

Businesses whose customers use Pinterest to look for ideas and products. Shops with a product catalog can run shopping ads from the same tag events.

## When to use something else

- **You cannot share visitor data with Pinterest.** The tag sends page and event data and sets cookies by design.
- **You need numbers that match your books.** Pinterest credits conversions up to 30 days after a click and 1 day after a view by default, and counts views.
- **The Pinterest Tag is not offered in your country.** Pinterest's help shows a notice in regions where the tag is not yet available.

Start with [installing the tag](doc:pinterest-ads/setup/install).
