---
title: Timeline
summary: Crazy Egg was founded in 2005 and was in beta by March 2006 as an early website heatmap tool; it later added recordings, A/B tests, surveys and error tracking, and dropped and restored a free plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.crazyegg.com/ai-info.md
    quotes:
      - "Founded: 2005"
      - "Founders: Neil Patel, Hiten Shah, Amee Shah, John Butler"
  - url: https://techcrunch.com/?p=1029
    quotes:
      - "March 13, 2006"
      - "Crazy Egg plans to launch in April and already has 4000 beta visitors signed up."
      - "There will be a free option which will be based on the number of visitors per month"
      - "They have been self-funded to date"
  - url: https://www.crazyegg.com/about-us
    quotes:
      - "In 2006 we decided that we were going to do something to change that."
      - "Snapshots now include a heatmap, scrollmap, overlay report, confetti report, and list report"
      - "We created one of the first heatmap technologies"
      - "our two co-founders Amee Shah and John Butler"
      - "User Recordings show you exactly how visitors navigate your site and A/B Testing lets you experiment"
  - url: https://growthramp.io/articles/hiten-shah
    quotes:
      - "We used to have a free plan at Crazy Egg and eventually decided to stop making it available for new customers."
  - url: https://www.crazyegg.com/pricing
    quotes:
      - "Does Crazy Egg have a free plan?"
      - "Unlimited A/B Testing, CTAs & Error Tracking"
      - "Unlimited Surveys & responses"
  - url: https://www.crazyegg.com/cookies
    quotes:
      - "Used by the legacy tracking script to identify returning visitors"
      - "Up to 31 days (expires on the first of the month)"
  - url: https://support.crazyegg.com/knowledge-base/custom-tracking-ce2-functions/
    quotes:
      - "window.CE_READY is now replaced with window.CE_API"
  - url: https://plugins.svn.wordpress.org/crazyegg-heatmap-tracking/trunk/readme.txt
    quotes:
      - "Plugin uses full tracking script instead of Account Number."
  - url: https://support.crazyegg.com/knowledge-base/glossary-of-terms/
    quotes:
      - "Five reports are generated from your Heatmap"
---

| When | What happened |
|---|---|
| 2005 | Founded by Neil Patel, Hiten Shah, Amee Shah and John Butler, according to the company[^1] |
| March 2006 | TechCrunch reviewed the beta: 4,000 people signed up, a public launch planned for April, a free tier promised, no outside funding so far[^2] |
| Later | Recordings and A/B tests joined the heatmap reports,[^3] as did surveys, pop-up calls to action and error tracking[^5] |
| Later | The free plan was closed to new customers. Hiten Shah, quoted by Growth Ramp, later called that good for revenue in the short term but not the best decision in the long term[^4] |
| By December 2026 | A free plan is offered again[^5] |

Crazy Egg dates itself both ways: one of its pages gives 2005 as the founding year,[^1] while its About page starts the story in 2006.[^3] The TechCrunch review fits both: work began before a launch planned for 2006. We found no dates for when recordings, A/B tests and the other features were added. The About page now says Amee Shah and John Butler lead the company.[^3]

## Old names and old code

- **Snapshots** are heatmap reports.[^3] Help articles use both words, and the glossary now says "Heatmap".[^9]
- **`_cer.v`** is a cookie from the old tracking script. It expires on the first of the month.[^6] If a site still sets it, the script there is probably out of date.
- **`CE_READY`** is the old name of the [`CE_API`](doc:crazy-egg/setup/recordings#start-from-javascript) callback.[^7]
- **An account number in the WordPress plugin** means a version before 2.0. Later versions store the whole script.[^8]
