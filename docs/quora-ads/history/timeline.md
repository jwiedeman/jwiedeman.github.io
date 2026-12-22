---
title: Timeline
summary: How Quora's ad platform grew from a closed 2016 beta to a self-serve platform with a pixel and a Conversion API.
status: proven
checked: 2026-12-22
sources:
  - url: https://techcrunch.com/2016/04/20/quora-begins-making-money-with-the-introduction-of-advertising
    quotes:
      - "April 20, 2016"
      - "Initially it is letting four advertisers on to its platform — Lever, Uber, Wealthfront and Sunrun"
  - url: https://techcrunch.com/2017/05/23/quora-just-launched-a-self-serve-ad-platform
    quotes:
      - "May 23, 2017"
      - "opening its self-serve ad platform to the public"
      - "Advertisers both large and small will be able to create text-based ads and mobile app install ads"
  - url: https://martech.org/quora-ads-platform-out-of-beta
    quotes:
      - "conversion tracking via a pixel has been available from the start"
      - "Quora ads can be targeted globally but are only supported in English"
  - url: https://martech.org/quora-advertisers-can-now-optimize-campaigns-for-conversions/
    quotes:
      - "Quora's ad platform just crossed the one-year mark in May"
      - "Earlier this year, it added support for multi-event conversion tracking"
      - "Quora this week introduced conversion-optimized campaigns"
  - url: https://martech.org/quoras-ad-pixel-now-supports-multi-event-conversion-tracking
    quotes:
      - "Existing pixel implementations will be tracked under the \"generic\" event tag"
      - "Quora's view-through attribution has a 24-hour window"
  - url: https://martech.org/quora-adds-features-to-help-advertisers-measure-and-attribute-conversions-more-accurately
    quotes:
      - "Quora on Wednesday announced two new features in its ad platform"
      - "Advanced Match and Conversion Windows are now available"
  - url: https://api.github.com/repos/quora/quora-capi-tag
    quotes:
      - "\"created_at\": \"2026-07-17T06:18:49Z\""
      - "Quora Conversions API tag for Google Tag Manager Server-Side"
  - url: https://brandstorynow.blogspot.com/2020/02/quora-adds-features-to-help-advertisers.html
    quotes:
      - "February 05, 2020"
      - "Quora on Wednesday announced two new features in its ad platform"
order: 1
---

| When | What happened |
|---|---|
| April 2016 | First ads, with four advertisers: Lever, Uber, Wealthfront and Sunrun[^1] |
| May 2017 | The self-serve platform opened to everyone, with text and app install ads.[^2] Conversion tracking by pixel was there from the start; ads were English-only[^3] |
| First half of 2018 | The pixel gained [separate event labels](doc:quora-ads/reference/events), and Quora began reporting view-through conversions. Until then there was one kind of conversion, which became the label "Generic"[^5] |
| Mid 2018 | Conversion-optimized bidding[^4] |
| February 2020 | [Advanced Match](doc:quora-ads/setup/consent#advanced-match) and adjustable [conversion windows](doc:quora-ads/use/attribution), announced together[^6][^8] |
| July 2026 | Quora created the public repository for its own Conversion API tag for server-side Google Tag Manager[^7] |

The February 2020 date comes from a repost of the trade press report, because the original page now shows a later date.[^8] The 2018 dates are worked out from the report on conversion bidding, which says the platform had just passed its first birthday and that event labels came "earlier this year".[^4] We found no dated announcement of the Conversion API itself.
