---
title: "Conversions from search"
group: "Measuring"
order: 9
summary: "Tie leads and sales to organic search: the report to use, why you cannot get conversions per query, and why clicks and sessions never match."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
    quotes:
      - "how well the page does in terms of driving engagement and conversions on your website"
      - "you could use the country, device, landing page dimensions"
      - "using Search Console bulk exports and Google Analytics BigQuery exports"
      - "Search Console reports only on the Google Search canonical URL, whereas Google Analytics reports on any URL that includes the tracking code"
      - "the default time zone is Pacific Time (PT)"
      - "while Search Console counts every click in Google Search"
      - "If your site is asking users to accept tracking, and users opt out, that can skew Google Analytics data."
      - "If the difference is small, you can ignore the discrepancies."
      - "what's important is that the general trends have the same pattern"
  - url: https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic
    quotes:
      - "The Referer header doesn't include the search query that the user entered."
      - "shows up as referral or direct traffic, check whether custom channel rules, referral exclusions"
      - "may replace the Referer with your own page's URL"
      - "When users in the United Kingdom click a link in Search generative AI features"
      - "it isn't added to links from Google Ads"
      - "This represents only part of your traffic from generative AI features in Google Search"
      - "redirects that don't preserve the query string drop URL parameters"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The page path associated with the first pageview in a session."
      - "The percentage of sessions in which any key event was triggered."
  - url: https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
    quotes:
      - "clicks are higher quality, where users are more likely to spend more time on the site"
      - "you might not optimize for these if you focus too much on clicks instead of the overall value of your visits from Search"
---

Search Console knows what people did before the click. Your analytics knows what they did after it. No shared ID joins the two, so conversions from search are measured by landing page, not by query.

First set up the conversion itself: [key events](doc:google-analytics/setup/key-events) in GA4, or [event tracking](doc:concepts/tracking/event-tracking) in general. Nothing about the event is special to search.

## The report to use

Open GA4's Landing page report and filter it to sessions from google / organic. Google recommends that view for seeing how well a page drives engagement and conversions.[^1] Two terms matter:

- **Landing page** is the first page of the session, not the page with the form.[^3] An article gets the credit when its reader goes on to buy.
- **Session key event rate** is the share of sessions with any key event.[^3] Filter it to the one you mean, or newsletter signups will hide a fall in sales.

People often find you through search and buy on a later visit. How that credit is shared is a matter of [attribution](doc:google-analytics/use/attribution): the session columns and the key event columns answer different questions.

## Conversions per query are an estimate

Google does not pass the search query to your site.[^2] The closest you can get is to join Search Console and GA4 on landing page, country and device, best done in BigQuery with both exports.[^1] That gives you the queries that led to a page and the conversions on that page. It does not say which query brought which buyer.

Sharing a page's conversions among its queries by clicks assumes that all of them convert equally. They seldom do: someone who typed your name is closer to buying than someone who typed a question. Separate [brand from non-brand](doc:concepts/seo/brand-vs-nonbrand-traffic) before you draw conclusions.

## Clicks and sessions will not match

Compare the trends, and ignore a small gap.[^1] When it is large or suddenly changes, check these:

| Cause | Effect |
|---|---|
| Visitor refuses tracking[^1] | Clicks can go without a session in GA4 |
| Time zone: Search Console defaults to Pacific Time[^1] | Days do not line up |
| Search Console reports only the canonical URL[^1] | GA4 lists more addresses; group the variants before joining |
| JavaScript or meta refresh redirect on arrival[^2] | The referrer may become your own page, so the visit no longer looks like one from Google |
| Custom channel rules or referral exclusions[^2] | Search visits filed as referral or direct |

## Visits from AI answers

For people in the United Kingdom, Google adds `googsrc=ai-uk` to the address when they click a link in AI Overviews, AI Mode or similar features. It is not added to ads. Record it as a filter or custom dimension on the landing page address, and make sure your redirects keep the query string.[^2] You can then compare how those visitors convert.

It covers UK users only.[^2] Do not scale it up to other countries. Google said in May 2025 that clicks from results with AI Overviews are of higher quality, and advised looking at conversions, not only clicks.[^4] That is the company's own claim, without figures; the parameter lets you test it on your UK traffic.
