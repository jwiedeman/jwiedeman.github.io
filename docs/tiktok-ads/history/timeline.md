---
title: Timeline
summary: How TikTok's ad business, its events and its Events API developed, and who runs advertising since the US joint venture.
status: proven
checked: 2026-12-22
sources:
  - url: https://newsroom.tiktok.com/introducing-tiktokfor-business?lang=en
    quotes:
      - 'Today, we''re excited to introduce TikTok For Business, our global brand and platform that is home to all current and future marketing solutions for brands.'
  - url: https://techcrunch.com/2020/06/25/tiktok-launches-tiktok-for-business-for-marketers-takes-on-snapchat-with-new-ar-ads
    quotes:
      - 'Today, the brands work closely with TikTok on buying and managing their campaigns and on performance reporting.'
      - 'like a $50 minimum on both daily campaign budgets and total budgets'
  - url: https://www.rudderstack.com/docs/destinations/streaming-destinations/tiktok-ads/cloud-mode/
    quotes:
      - 'TikTok will sunset the Events 1.0 API by the second half of 2024.'
      - 'Renamed by TikTok. TikTok still accepts it and converts it to Purchase.'
      - 'Deprecated. TikTok will retire it in 2027.'
  - url: https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc
    quotes:
      - 'January 23, 2026'
      - 'Today, TikTok USDS Joint Venture LLC has been established'
      - 'ByteDance retains 19.9% of the Joint Venture.'
      - 'TikTok USDS Joint Venture''s mandate is to secure U.S. user data, apps and the algorithm'
      - 'have decision-making authority for trust and safety policies and content moderation'
      - 'certain commercial activities, including e-commerce, advertising, and marketing'
  - url: https://ads.tiktok.com/help/article/about-tiktok-pixel-consent-mode
    quotes:
      - 'Last updated: November 2026'
      - 'TikTok will automatically delete previously collected historical website data associated with that user’s consented interaction'
  - url: https://newsroom.tiktok.com/tiktok-for-business-launches-new-smb-solutions?lang=en
    quotes:
      - 'July 08, 2020'
      - 'The global availability of TikTok''s self-serve advertising solutions'
      - 'including $100 million in ad credits for small businesses worldwide'
order: 1
---

| When | What happened |
|---|---|
| June 25, 2020 | TikTok launched **TikTok For Business** as the home of all its marketing products.[^1] At the time, brands still worked with TikTok's staff to buy and manage campaigns, and the minimum campaign budget was already $50[^2] |
| July 8, 2020 | Self-serve buying in Ads Manager opened to businesses worldwide, with $100 million in ad credits for small businesses[^6] |
| Second half of 2024 | Planned end of Events API 1.0 in favor of 2.0, according to RudderStack[^3] |
| By 2026 | `CompletePayment` became `Purchase` and `SubmitForm` became `Lead`. `ClickButton` and `PlaceAnOrder` were deprecated.[^3] See [renamed events](doc:tiktok-ads/reference/events#renamed-and-retired-names) |
| January 2026 | The TikTok USDS Joint Venture was established for the US. ByteDance kept 19.9%. TikTok's global business kept advertising, marketing and e-commerce[^4] |
| November 2026 | TikTok's help page on consent mode, updated that month, says that revoking consent also deletes the website data collected earlier from that visitor[^5] |
| 2027 | `ClickButton` and `PlaceAnOrder` are due to be retired, according to RudderStack[^3] |

We could not confirm the exact date of the event renames.

## What the joint venture changed for advertisers

Who buys and sells the ads did not change. The venture took over US user data, the recommendation algorithm and content moderation, while TikTok's global business kept running advertising.[^4]
