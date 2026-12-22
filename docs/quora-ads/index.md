---
title: Quora Ads
summary: Quora's self-serve ad platform for reaching people while they research a question; you measure results with the Quora Pixel on your site and the Conversion API from your server.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/quora-ads-faq
    quotes:
      - "generally include different locations such as topic feeds, user feeds, question pages, and Quora email digest"
      - "Promoted Answers, Text Ads, Image Ads, Video Ads, Lead Generation Forms, and App Installs"
      - "Promoted Answers are exclusive to Quora"
      - "track Custom Events and conversions based on URL page load events without needing to install an Event Pixel"
  - url: https://business.quora.com/advertising/targeting-types
    quotes:
      - "Position ads alongside questions and feeds tagged with specific topics"
      - "Reconnect with customers who visit Quora after visiting your website"
      - "Send your message to users who read questions with your specified keywords"
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "it is required to measure conversions and create Website Traffic Audiences"
      - "installed on the specific page, or inline action event, of your website where a conversion event occurs"
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "conversions can't be attributed without it"
      - "Events sharing an event_id are counted once"
      - "Quora Ads are English-only"
      - "Quora runs a second-price auction"
  - url: https://martech.org/quora-adds-features-to-help-advertisers-measure-and-attribute-conversions-more-accurately
    quotes:
      - "Quora's current defaults of a 28-day click-through, 1-day view-through will apply"
  - url: https://business.quora.com/pricing
    quotes:
      - "Quora Ads has a $5 minimum daily budget per campaign"
      - "In practice, $5/day produces minimal data"
      - "the Quora Pixel is free to install"
  - url: https://business.quora.com/advertising/what-works
    quotes:
      - "Target CPA works best once an ad set is reaching about 20 conversions a week. Below that, delivery can be very low"
  - url: https://newage.agency/en/blog/quora-ads/amp/
    quotes:
      - "All users added to an advertising account receive the same User role, which effectively grants full account access"
---

Quora Ads places ads in Quora's topic feeds, user feeds, question pages and email digest. The formats are text, image and video ads, lead forms, app installs, and Promoted Answers, which pay to distribute an ordinary Quora answer and exist nowhere else.[^1]

What sets it apart is targeting by what people are asking. You can appear beside a topic, a keyword or one specific question, follow up with people who read such questions earlier, or retarget your own site visitors.[^2]

## How measurement works

1. The **Base Pixel** goes on every page. The pixel needs it to record conversions and to build website audiences. **Event Pixels** go where a conversion happens.[^3]
2. **Custom Events** are the no-code alternative: conversions defined by a page URL.[^1]
3. The **Conversion API** sends conversions from your server. It needs the click ID (`qclid`) to credit an ad, and a shared `event_id` so that a conversion the pixel also reports is counted once.[^4]
4. Quora credits conversions inside a [click or view window](doc:quora-ads/use/attribution), [[fact:quora-ads#default_windows]] unless you change it.[^5]

## Who it suits

It suits products people research by asking questions, such as software, finance and travel, and small tests: the minimum daily budget is [[fact:quora-ads#min_daily_budget]], though Quora itself says $5 a day yields very little data.[^6]

## When to use something else

- **You advertise in another language.** Quora Ads is English-only.[^4]
- **You want conversion bidding at low volume.** Target CPA needs about [[fact:quora-ads#conversion_bidding_minimum]]; below that, ads may barely run.[^7]
- **You need access levels.** Everyone you add gets the same full access, according to an agency guide to the platform.[^8]

## Costs

The pixel is free.[^6] You pay for media through a second-price auction,[^4] so your bid is a ceiling and not the price you pay.

Start with [account structure](doc:quora-ads/admin/account-structure), then [install the pixel](doc:quora-ads/setup/install).
