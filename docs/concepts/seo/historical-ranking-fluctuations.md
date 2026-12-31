---
title: "Ranking fluctuations and drops"
group: "Measuring"
order: 5
summary: "Why Google rankings fluctuate, how to tell normal movement from a real drop, and the order in which to check the report, updates, technical faults and demand."
status: proven
checked: 2026-12-30
recheck: 2027-01-15
sources:
  - url: https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops
    quotes:
      - "Google is always improving how it assesses content and updating its search ranking and serving algorithms accordingly"
      - "positions aren't static or fixed in place"
      - "Impressions and clicks are ultimately the measure of success for your site."
      - "without a big change in impressions"
      - "the open web itself is constantly changing with new and updated content"
      - "without you needing to do anything"
      - "you shouldn't focus too much on your absolute position"
      - "self-assess your whole website overall (not just individual pages)"
      - "some changes can take effect in a few days, while others could take several months"
      - "there's no guarantee that changes you make to your website will result in"
      - "The drop might be related to a change in the data processing or a logging error."
      - "Small fluctuations in position can happen at any time"
      - "we recommend avoiding making radical changes if your page is already performing well"
      - "dropping from the top 10 results to position 29"
      - "meaning there would be a slower drop in traffic"
      - "check them on Google Trends to understand if the drop was only for your website or throughout the web"
      - "a medium-sized website can take a few weeks for Google to notice the change; larger sites can take longer"
      - "Select Clicks Difference to order it based on pages that lost the most traffic."
      - "If you'd like to extend the 16 months"
      - "check the Manual Actions report"
      - "If your impressions remain the same but your clicks drop"
  - url: https://www.seroundtable.com/google-search-console-fix-data-logging-issue-41260.html
    quotes:
      - "A logging error prevented Search Console from accurately reporting impressions from May 13, 2025 until April 27, 2026."
      - "Only impressions and related metrics - CTR and average position - were affected; clicks were not affected by the error"
      - "this is only fixed going forward and the old data will not be fixed"
  - url: https://www.seroundtable.com/google-search-console-data-num-block-40143.html
    quotes:
      - "Google dropped the num parameter to see more search results on a page"
      - "Google later confirmed the num parameter is not officially supported."
      - "Tyler Gargula posted on LinkedIn that he looked at just about 320 profiles"
      - "87.7% of those properties / sites experienced drops in impressions"
      - "a noticeable decline in desktop impressions, resulting in a sharp increase in average position"
      - "Many speculate this is being we are no longer seeing scraper tools inject fake impressions"
  - url: https://developers.google.com/search/docs/appearance/core-updates
    quotes:
      - "We recommend waiting at least a full week after a core update completes before analyzing your site in Search Console."
      - "comparing this week with a week before the core update started rolling out"
      - "Avoid doing \"quick fix\" changes"
      - "it could take several months for our systems to learn and confirm"
      - "don't target specific sites or individual web pages"
  - url: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history
    quotes:
      - "January 2027 core update 16 Dec 2026"
      - "December 2026 spam update 8 Dec 2026 1 day, 4 hours"
      - "December 2026 core update 24 Nov 2026 23 days, 19 hours"
      - "November 2026 core update 10 Nov 2026 13 days, 20 hours"
  - url: https://www.seroundtable.com/google-generative-ai-performance-report-data-bug-42527.html
    quotes:
      - "A logging error caused a decrease in impressions on the Generative AI performance report in Search for data from November 9 - November 11, 2026."
---

Google rankings fluctuate because the web keeps changing: pages are added and updated all the time, and Google keeps updating its ranking systems.[^1] A move of a place or two is normal and needs no action. A fall worth your time is large, lasts for weeks, and shows in **clicks**.

## Tell a real drop from normal movement

Open the Performance report in Search Console, turn on **Average position**, and compare the period with a similar one before it. Then filter to one important query at a time.[^1]

| What you see | What it is | What to do |
|---|---|---|
| A few places, such as 2 to 4. Impressions hold, though clicks can fall noticeably | Small drop[^1] | Wait. Google advises against radical changes to a page that already does well, and it can move back by itself[^1] |
| Out of the top 10, such as to 29, across many terms | Large drop[^1] | Go through the causes below, then take an honest look at the whole site, not only the pages that fell[^1] |
| Position changes, clicks do not | Possibly the report, not the ranking | Start with step 1 |

Average position moves for reasons other than rank, because it is an average over whichever searches showed you. Google itself says not to focus too much on absolute position, and to judge by impressions and clicks.[^1]

Work through the causes in this order, because the first ones take minutes to rule out.

## 1. Is it the report?

Google's first advice is to check its Data Anomalies page, since a drop can be a change in processing or a logging error.[^1] Recent examples that still sit in your charts:

| Dates | What happened | Affected |
|---|---|---|
| September 2025 | Google stopped honoring `num=100`, which showed 100 results on one page[^3] | Desktop impressions fell and average position improved on many sites[^3] |
| 13 May 2025 to 27 April 2026 | Logging error, since fixed, but old data stays wrong[^2] | Impressions, click-through rate and average position, not clicks[^2] |
| 9 to 11 November 2026 | Logging error in the generative AI report[^6] | Impressions in that report[^6] |

The `num=100` change has only a brief confirmation from Google, that the parameter is not officially supported. In a sample of about 320 Search Console properties that Tyler Gargula posted on LinkedIn, reported by Search Engine Roundtable, 87.7% lost impressions. The usual explanation is that scraping tools, such as rank trackers, stopped creating false impressions; that is the industry's reading, not Google's.[^3]

The two long episodes overlap. Do not compare impressions or average position from 2025 with today's. Compare clicks.

## 2. Is an update running?

Google lists its ranking updates, with start dates and durations, on the [Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history). Late 2026 was crowded:[^5]

| Update | Started | Lasted |
|---|---|---|
| November 2026 core update | 10 November | 13 days, 20 hours |
| December 2026 core update | 24 November | 23 days, 19 hours |
| December 2026 spam update | 8 December | 1 day, 4 hours |
| January 2027 core update | 16 December | Still running on 30 December |

Google recommends waiting a full week after a core update ends, then comparing that week with the week before it began.[^4] With updates back to back, there is no clean week between them. Compare with early November instead, and be honest that you cannot say which update did it.

A core update is not a penalty and does not target single sites. Google warns against quick fixes, and says that improvements can take months to count.[^4]

## 3. Is it a technical fault?

Look at which pages lost clicks. In the Performance report, compare two periods, open the **Pages** table and sort by **Clicks Difference**.[^1]

- **Whole site, overnight:** server failure, robots.txt or a security problem. Check the Page indexing and Security Issues reports.
- **One template or folder:** a release. Compare the date with your deployment log. A stray `noindex` works slowly, because each page drops only after Google crawls it again.[^1]
- **After changing addresses:** some movement is normal. A medium-sized site can take a few weeks, a larger one longer.[^1] Check your [redirects](doc:concepts/seo/redirect-chains).
- **Spam:** see whether the Manual Actions report has an entry.[^1]

## 4. Did people stop searching?

If impressions and clicks fall together but position holds, demand may have dropped. Set the date range to 16 months to see whether it happens every year, then look up your main queries in Google Trends.[^1] Split [brand from non-brand](doc:concepts/seo/brand-vs-nonbrand-traffic) first: a fall in searches for your name is not a ranking problem.

If impressions hold and only clicks fall, go to [click-through rate](doc:concepts/seo/organic-click-through-rate-ctr).

## If none of these fit

After a large drop, improve the site as a whole and give it time. Google says some changes take effect in a few days and others in several months, and that nothing guarantees a recovery.[^1] Slow declines over many months are covered under [content decay](doc:concepts/seo/content-decay-monitoring).

Search Console keeps only 16 months. To compare further back, export the data now, through the API or the bulk export.[^1] Keep a dated list of releases, migrations and tracking changes beside it. Without that list, every update looks guilty.
