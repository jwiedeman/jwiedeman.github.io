---
title: Google Ads
summary: Google's self-serve ad auction for Search, YouTube, Display, Shopping and more. You set a budget and bids, pay per click or impression, and measure results with conversion tracking on your site.
status: proven
checked: 2026-12-23
sources:
  - url: https://business.google.com/us/google-ads/
    quotes:
      - "Google Ads can appear across various Google-owned properties and partner networks"
      - "Google Search YouTube Google Play Discover Gmail Google Display Network"
      - "Performance Max campaigns help you maximize conversions and ROI from a single, AI-powered campaign"
      - "Shopping ads show your products across Google Search"
      - "Demand Gen campaigns help create and convert demand by reaching consumers even when they aren't actively searching for you"
  - url: https://support.google.com/google-ads/answer/1704373
    quotes:
      - "in the Shopping tab, and Google Maps, including the Maps app"
  - url: https://support.google.com/google-ads/answer/9028765
    quotes:
      - "On July 24th, 2018, Google AdWords became Google Ads."
  - url: https://ads.google.com/home/pricing/
    quotes:
      - "Setting your bidding preferences tells Google what you're willing to spend for a click or number of views for your ad"
      - "It sets bids for each individual auction"
      - "Manual bidding, which allows you to determine what you want to pay"
  - url: https://support.google.com/google-ads/answer/10486637
    quotes:
      - "Your daily spending limit (2 times your average daily budget for most campaigns)"
      - "Your monthly spending limit (30.4 times your average daily budget for most campaigns)"
      - "the cost of all the clicks or impressions that the campaign received"
  - url: https://developers.google.com/ads/blog/posts/2026/02/minimum-budget-requirement-for-demand
    quotes:
      - "Starting on April 1st, 2026, the Google Ads API will begin enforcing a minimum daily budget of 5 USD, or the equivalent in local currency, for all Demand Gen campaigns."
  - url: https://developers.google.com/google-ads/api/docs/concepts/api-structure
    quotes:
      - "Each customer contains one or more active campaigns."
      - "Each campaign contains one or more ad groups, used to group your ads into logical collections."
      - "a Performance Max campaign contains asset groups"
  - url: https://support.google.com/google-ads/answer/3095550
    quotes:
      - "After someone clicks your ad, auto-tagging adds a bit of additional information a parameter called GCLID"
      - "Auto-tagging is turned on by default for new accounts."
  - url: https://support.google.com/google-ads/answer/7548399
    quotes:
      - "Using the Google tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought a user to your site."
      - "the event snippet tells the Google tag when to track a conversion"
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "The primary conversion columns mentioned above are calculated based on the time of the click, not the time of the conversion."
      - "may include modeled conversions in cases where you aren't able to observe all conversions"
      - "Discrepancies, often up to 20%, are expected due to different attribution models"
      - "the data in the Conversions column is used for your bidding strategies"
  - url: https://support.google.com/google-ads/answer/10995103
    quotes:
      - "The action is excluded from the Conversions column used for bidding optimization but is tracked and reported in the All conversions column"
      - "If you include a secondary conversion action in a custom goal, it will be used for bidding when you set the custom goal in campaign settings."
  - url: https://support.google.com/google-ads/answer/3123169
    quotes:
      - "any changes apply to all conversions going forward"
  - url: https://support.google.com/google-ads/answer/3438531
    quotes:
      - "Any changes to conversion count settings will only apply to future conversion reporting."
  - url: https://support.google.com/google-ads/answer/6259715
    quotes:
      - "it only changes the way your conversions are counted in your Conversions and All conversions columns going forward"
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "Your Google tags will be upgraded to fully capable Google Tag Manager containers."
  - url: https://iabtechlab.com/wp-content/uploads/2022/04/Ads.txt-1.1.pdf
    quotes:
      - "publicly declare their authorized advertising systems and identifiers within those systems"
  - url: https://support.google.com/google-ads/answer/6366577
    quotes:
      - "that takes place every time someone searches on Google or visits a site that shows ads"
      - "main factors in the ad auction that determine which ads appear, and in what order"
      - "the maximum amount you're willing to pay for a click on your ad. How much you actually end up paying is often less"
---

Google Ads sells ad space through an auction. Ads can appear on Google Search, YouTube, Google Play, Discover, Gmail and the Display Network,[^1] and in the Shopping tab and Google Maps.[^2] You set a budget and bids. An auction, run every time someone searches or opens a page that shows ads, decides which ads appear and in what order, and you often pay less than you bid for a click.[^17] Until July 24, 2018 it was called Google AdWords.[^3]

## What it costs

You pay for the clicks or impressions your campaigns receive, up to limits set by each campaign's average daily budget. For most campaigns those are twice that amount in a day and 30.4 times it in a month.[^5] Check the [campaign exceptions and mid-month changes](doc:google-ads/admin/account-structure#budgets-and-spend) before projecting a monthly bill. You choose the bids or let Smart Bidding set them for each auction.[^4]

Demand Gen campaigns have a floor: since April 1, 2026 the Google Ads API enforces a budget of at least $5 a day for them, or the local equivalent.[^6]

## How it fits together

1. An **account** holds billing, users and conversion settings. Agencies group accounts under a [manager account](doc:google-ads/admin/account-structure).
2. The account holds **campaigns**. Each campaign holds **ad groups**, which hold the ads. Performance Max campaigns hold asset groups instead.[^7]
3. **Auto-tagging**, on by default in new accounts, adds a [click ID](doc:google-ads/reference/click-ids) to the landing page URL when someone clicks an ad.[^8]
4. The **Google tag** on your site stores an identifier for the click in a cookie on your own domain. When the visitor later buys or signs up, an event snippet tells the tag to record a [conversion](doc:google-ads/setup/track-events).[^9]
5. Bid strategies use the numbers in the **Conversions** column.[^10] Bad conversion data means bad bids, which is why most of this book is about measurement.

## Who it suits

- Businesses whose customers search for what they sell. Search ads catch demand that already exists.
- Shops with a product feed, through Shopping and Performance Max campaigns.
- Anyone who can measure a sale or lead and feed it back. Automated bidding toward conversions needs conversions to learn from.

## When to look elsewhere

- **Nobody searches for your product yet.** Search campaigns have little to catch. Google's own answer is Demand Gen, which reaches people who are not searching for you.[^1] Compare it with ads on social platforms.
- **You cannot measure results.** Without conversions you are left with bids set by hand[^4] and guesswork about what worked.
- **You need the numbers to match your books.** Google Ads counts a conversion at the time of the click, may include modeled conversions, and says gaps of up to 20% against other tools are expected.[^10]
- **Your buyers are elsewhere.** Compare [Microsoft Advertising](doc:microsoft-advertising) for other search traffic and [LinkedIn Ads](doc:linkedin-ads) for business buyers.

## What surprises people

- Conversions for recent days keep rising, because late ones are added to the time of the click. See [attribution](doc:google-ads/use/attribution#reported-on-the-day-of-the-click).
- Secondary conversion actions stay out of the **Conversions** column and out of bidding, unless you put them in a custom goal that a campaign uses. Then they are bid on.[^11] See [primary and secondary](doc:google-ads/setup/track-events#primary-or-secondary).
- A new conversion window,[^12] counting method[^13] or attribution model[^14] applies only from then on. Past figures stay as they were.
- Google is turning Google tags into Tag Manager containers.[^15] The [install page](doc:google-ads/setup/install) explains what that means for Ads.

`ads.txt` is not for advertisers. It is a file in which a publisher lists who may sell its ad space.[^16] See [domain spoofing](doc:concepts/security/domain-spoofing).

Start with [install](doc:google-ads/setup/install), then [track conversions](doc:google-ads/setup/track-events).
