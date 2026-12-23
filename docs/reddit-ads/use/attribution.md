---
title: Attribution and click IDs
summary: Reddit credits conversions within a click window of 1, 7 or 28 days and an optional view window no longer than it, set once for all campaigns, and passes clicks to your site as rdt_cid.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview
    quotes:
      - "click-through or view-through and click-through (the default)"
      - "All your campaigns attribute conversions with the attribution type and windows you choose."
      - "Your view window can't be longer than your click-through window."
      - "28 days (click-through) and one day (view-through) 1 day 7 days 28 days"
      - "A user clicks your ad and completes a conversion action on your site. 28 days 1 day 7 days 28 days"
      - "if someone sees your ad (without clicking on it) and buys something from your site within a day, Reddit counts that as a sale thanks to the ad"
  - url: https://business.reddithelp.com/articles/Knowledge/Events-Manager
    quotes:
      - "Edit attribution settings: View and change your attribute type and window."
      - "All event counts are pre-deduplicated."
  - url: https://ads-api.reddit.com/docs/blog/december-2026-reporting-api-changes
    quotes:
      - "The effective date for these changes is December 8, 2026."
      - "This change applies to reporting in both the API and Ads Manager. Previously retrieved historical totals may change after the daily refresh."
  - url: https://ads-api.reddit.com/docs/v3/guides/programs/capi/click-id-persistence
    quotes:
      - "appended to the landing page URL when a user clicks through an ad from Reddit"
      - "By default, this match key is automatically shared when passing events with the Reddit Pixel. You can implement click ID persistence to share it for the Conversions API (CAPI)."
      - "Click ID will be automatically passed when integrating with Tealium or the Ads Manager Google Tag Manager flow."
      - "We recommend combining methods so click IDs persist reliably"
      - "Ensure compliance with regional consent requirements when using browser-based storage."
      - "Include the click ID as a hidden input in forms to pass back to your server automatically."
      - "Store the click ID in the user’s server-side session upon landing"
      - "This keeps the click ID intact through redirects."
      - "document.cookie = `_rdt_cid=${clickId}; path=/;"
      - "Open your test URL and select your ad."
      - "Ensure the rdt_cid value in the landing page URL matches data.events[].click_id in your CAPI event payload."
  - url: https://www.redditstatic.com/ads/pixel.js
    quotes:
      - 'a="_rdt_cid",f="_rdt_em",c="_rdt_pn",l="_rdt_uuid"'
      - 'clickId=r,cr(a,r,90)'
  - url: https://business.reddithelp.com/articles/Knowledge/Set-up-a-Reddit-Ads-Campaign
    quotes:
      - "Choose your Reddit Pixel, sales goal, and optimization window."
      - "These will be used to optimize your campaign for a specific event and when to credit your ads to that event."
      - "Tip: Use a 7-day click, 1-day view optimization window."
order: 1
---

## Windows

Change them in the attribution settings of **Events Manager**.[^2] One choice applies to all your campaigns.[^1]

| Type | Windows | Default[^1] |
|---|---|---|
| Click-through only | 1, 7 or 28 days | 28 days |
| View-through and click-through (default, recommended by Reddit) | 1, 7 or 28 days each | [[fact:reddit-ads#default_attribution]] |

The view window cannot be longer than the click window: with a 7-day click window you cannot pick a 28-day view window.[^1]

Sales and leads campaigns also ask for an **optimization window** in campaign setup, which cannot be changed later. Reddit uses it to optimize the campaign and to decide when an ad earns credit for the chosen goal. It suggests 7-day click and 1-day view for `Purchase`,[^6] which is shorter than the reporting default above. What windows do in general is on [attribution windows](doc:concepts/tracking/attribution-windows).

## Why Reddit reports more than your analytics

With the default, someone who saw your ad without clicking and bought within a day counts as a Reddit conversion.[^1] Your analytics tool never sees that view, and credits the sale to whatever brought the person to the site. Compare click-through conversions with your analytics, and treat view-through as Reddit's estimate.

Two more differences come from where you look:

- Events Manager counts every event it receives, before duplicates are removed.[^2] Use campaign reports for results.
- Since December 8, 2026, conversions that arrive late are added to earlier days in a daily refresh, in Ads Manager as well as the API.[^3] Yesterday's total can still change, so wait a few days before you close a report.

## The click ID

When someone clicks a Reddit ad, Reddit adds `rdt_cid` to the landing URL. The pixel passes it on automatically. For CAPI, your site has to keep it and your server has to send it as `click_id`, unless you use Tealium or the Google Tag Manager setup in Ads Manager, which do it for you.[^4]

If the pixel is on the landing page, part of the work is done: its script saves the ID in a first-party cookie, `_rdt_cid`, for 90 days.[^5] Your server can read it there. Reddit's guide has you set a cookie with this name yourself[^4] and does not say that the pixel does it. We found that in the script on December 22, 2026, so test it before you rely on it. It is missing when the pixel is blocked or its [first-party cookies](doc:reddit-ads/setup/consent#first-party-cookies) are off.

Reddit suggests combining methods to keep it:[^4]

- a first-party cookie or `localStorage` on landing, which needs consent where cookies do,
- a hidden form field, so it reaches your server with the lead,
- the server-side session.

Make sure redirects keep query parameters, or the ID never reaches the page. To test, open your ad's test URL, click the ad and check that the `rdt_cid` in the address bar matches the `click_id` your server sends.[^4]
