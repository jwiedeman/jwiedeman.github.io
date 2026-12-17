---
title: Quora Ads
summary: Quora's self-serve ad platform for reaching people while they research a question; you measure results with the Quora Pixel on your site and the Conversion API from your server.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029051592-About-Quora-Ads
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010303387-About-the-Quora-Pixel
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/23065751885069-Conversion-API-Overview
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/14928208486669-Budget-Setting-Best-Practices
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029362791-Create-an-Advertising-Account
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360019677592-Can-I-change-the-time-zone-of-my-account
  - https://techcrunch.com/2017/05/23/quora-just-launched-a-self-serve-ad-platform
---

Quora Ads shows text, image, video and promoted-answer ads on Quora's question pages and feed. You target by topic, question, keyword or interest, or by audiences such as site visitors and lookalikes. Quora pitches it as a way to reach people while they research a product.

## How measurement works

1. The **Base Pixel** goes on every page. It builds website audiences and is required for any conversion tracking.
2. **Event Pixels** fire on conversions, under one of Quora's fixed labels such as Purchase or Generate Lead. **Custom Events** are an alternative: conversions defined by URL in Ads Manager, with no extra code.
3. The **Conversion API** sends conversions from your server, matched mainly by the Quora click ID (`qclid`), with an `event_id` to avoid counting a conversion twice.
4. Quora credits conversions within a [click or view window](doc:quora-ads/use/attribution), 28 days and 1 day by default.

## Who it suits

- Products people research by asking questions: software, education, finance, travel, consumer technology.
- English-language campaigns. Quora Ads runs only in English.
- Small tests. The minimum daily budget is [[fact:quora-ads#min_daily_budget]].

## When to use something else

- **You need conversion-optimized bidding at low volume.** It needs about [[fact:quora-ads#conversion_bidding_minimum]], or ads barely deliver.
- **You need fine access control.** Every user on an ad account has the same full access.
- **You need hands-on support at small spend.** Quora says it cannot assign account managers on request.
- **Your reporting runs in a time zone other than Pacific.** Ads Manager runs on Pacific Time and cannot be changed.

## Costs

The pixel and Conversion API are free. You pay for clicks, impressions or conversions by auction, with a daily budget of at least [[fact:quora-ads#min_daily_budget]].

Start with [account structure](doc:quora-ads/admin/account-structure), then [install the pixel](doc:quora-ads/setup/install).
