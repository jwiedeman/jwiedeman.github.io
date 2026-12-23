---
title: X Ads
summary: The ad platform of X, formerly Twitter. You measure results with the X Pixel on your site and the Conversion API from your server, both tied to events you create in Events Manager.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.x.com/x-ads-api/campaign-management
    quotes:
      - "Promoted Ads are clearly labeled as Promoted when an advertiser is paying for their placement on X."
      - "Objectives impact how we optimize campaigns in our auctions and how we bill on those campaigns."
      - "Target people with the same interests as followers of specific users."
      - "Target the followers of any fully promotable users for the current account"
      - "You can use up to 1000 keywords for targeting (per line item)."
  - url: https://www.nbcnews.com/business/business-news/elon-musks-spacex-acquires-xai-rcna257121
    quotes:
      - "SpaceX on Monday acquired xAI, the artificial intelligence startup that also owns the X social media platform"
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/README.md
    quotes:
      - "is the conversion tracking tag for X Ads"
  - url: https://docs.x.com/x-ads-api/measurement/gtm-server-side
    quotes:
      - "We recommend running the X Pixel and the Conversion API for the same events (a redundant setup), then sending a shared Conversion ID so X can deduplicate."
      - "Website click-throughs from X ads append twclid to the landing-page URL."
      - "Each conversion you want to optimize or report on should exist in Events Manager."
      - "The Conversion API can run on its own."
  - url: https://docs.x.com/x-ads-api/introduction
    quotes:
      - "Allow up to 3 business days for review."
  - url: https://github.com/xdevplatform/x-ads-plugins/blob/main/claude/skills/x-ads/SKILL.md
    quotes:
      - "without one, conversions are not tracked and delivery cannot optimize on them"
      - "Campaigns and line items always start as a draft and don't serve or spend."
  - url: https://docs.x.com/x-ads-api/mcp
    quotes:
      - "Agents can inspect accounts, pull performance stats, create campaigns and creatives, manage audiences, and set up conversion tracking"
  - url: https://en.wikipedia.org/wiki/X_(social_network)
    quotes:
      - "On April 13, 2010, Twitter announced plans to offer paid advertising"
      - "Twitter was rebranded to X on July 23, 2023"
      - '(February 2, 2026). "Elon Musk Merges SpaceX With His A.I. Start-Up xAI"'
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 'document.querySelectorAll("input, select, textarea")'
      - 'C=["email_address","phone_number","first_name","last_name"]'
      - 'const t=u.twclid.getTwclidParams(e.getPixelId());n.set(t)'
  - url: https://docs.x.com/x-ads-api/analytics
    quotes:
      - "Total number of clicks, including favorites and other engagements"
  - url: https://docs.x.com/x-ads-api/audiences
    quotes:
      - "If an audience with less than 500 users is matched, it will not be available for targeting in the X Ads UI."
---

X Ads places promoted posts, marked **Promoted**, among the ordinary posts on X.[^1] Twitter announced its first ads in 2010 and was renamed X in 2023.[^8] It has belonged to SpaceX since February 2026.[^2] [^8] The [timeline](doc:x-ads/history/timeline) has the rest.

## How measurement works

1. The **X Pixel** is the tag on your site.[^3] On its own the base code counts page views, not the sales and leads you want to track.
2. For each result you want to count, you create an **event** in Events Manager.[^4] It gets an ID, and your page [sends that ID](doc:x-ads/setup/track-events) when the result happens.
3. A click on an ad brings `twclid`, the [click ID](doc:x-ads/use/attribution#the-click-id), to your landing page.[^4] The pixel sends it back with each event,[^9] so that X can connect the sale to the click.
4. The [Conversion API](doc:x-ads/setup/server-side) sends the same events from your server. X recommends running both, with a shared ID so that nothing is counted twice.[^4]

The Conversion API can also run without the pixel.[^4] With neither in place, X cannot report website conversions or optimize delivery for them.[^6]

## What is particular to X

**Targeting follows conversation.** You can target up to 1,000 keywords per ad group, and people who share interests with the followers of chosen accounts. You cannot target a competitor's followers themselves: direct follower targeting covers only your own.[^1]

**Reported "clicks" include likes.**[^10] Read [why X reports differently](doc:x-ads/use/attribution#why-x-reports-differently-from-your-analytics) before you compare X with your analytics.

**The pixel collects more than you ask it to.** Among other things it reads email and phone fields on your forms.[^9] See [what it collects and how to stop it](doc:x-ads/setup/install#what-the-pixel-collects-by-itself).

**AI assistants can run the account.** X hosts an MCP server through which an assistant can read results and create campaigns.[^7] New campaigns start as drafts and spend nothing until someone activates them.[^6]

## When to use something else

- **Your plan rests on a small customer list.** An audience that matches fewer than 500 people on X cannot be targeted in Ads Manager.[^11]
- **You want server tracking from your own code this week.** That needs an X developer account and Ads API access, and X says to allow up to 3 business days for review.[^5] The Google Tag Manager tag avoids it.

## Costs

Ads are sold by auction, and what you pay for depends on the objective.[^1] We found no minimum budget in X's developer documentation, and could not read its help center.

Start with [account structure](doc:x-ads/admin/account-structure), then [install the pixel](doc:x-ads/setup/install).
