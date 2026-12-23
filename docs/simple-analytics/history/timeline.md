---
title: Timeline
summary: Adriaan van Rossum launched Simple Analytics in Amsterdam in September 2018 as a paid product; Iron Brands joined in 2022, a free plan followed in 2024, and script version 12 in October 2026 brought the largest change to tracking.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.simpleanalytics.com/about
    quotes:
      - "Simple Analytics started in September 2018 when Adriaan, a developer from the Netherlands, grew frustrated with the state of web analytics."
      - "In 2022, Iron joined as co-founder to lead marketing and growth."
      - "Three people: Adriaan van Rossum, Iron Brands, Aleksandar Ivanov"
      - "Independent and self-funded"
  - url: https://news.ycombinator.com/item?id=18024277
    quotes:
      - "Show HN: I made a privacy-first minimalist Google Analytics (simpleanalytics.io)"
      - "AdriaanvRossum on Sept 19, 2018"
  - url: https://docs.simpleanalytics.com/what-we-collect
    quotes:
      - "Update: Nov 21, 2019. Just to be completely transparent: we found IPs in our logs when requests on our server were failing."
      - "replacing IPs with zeros"
      - "Update: July 1, 2020. We now store User Agents anonymized."
      - "Added: July 20, 2020. We now store all UTM-parameters and not just the utm_source."
  - url: https://www.simpleanalytics.com/changelog
    quotes:
      - "April 27, 2024 New payment system, website views, and team roles"
      - "along with a revised pricing structure"
      - "July 4, 2024 New team roles"
      - "The read-only role has been renamed to Viewer"
      - "July 29, 2024 Rename funnel to goal"
      - "it wasn't clear that our \"funnel\" didn't always have the same session"
      - "October 31, 2025 API v6"
      - "October 28, 2026 Embed script v12"
      - "This is the biggest update ever to our embed script."
      - "December 7, 2023 Simple Analytics' AI"
  - url: https://www.simpleanalytics.com/press/milestones
    quotes:
      - "Feb 10, 2025"
      - "Last year we implemented the free plan"
  - url: https://www.simpleanalytics.com/blog/how-a-reverse-trial-will-push-simple-analytics-to-the-next-level
    quotes:
      - "That’s why I launched with paid plans only."
  - url: https://docs.simpleanalytics.com/script/v13
    quotes:
      - "Our public script is now at v13. You get it automatically with latest.js."
---

| Date | Event |
|---|---|
| September 2018 | Adriaan van Rossum starts Simple Analytics,[^1] with paid plans only.[^6] It appears on Hacker News on September 19, at the address simpleanalytics.io[^2] |
| November 21, 2019 | The company discloses that visitors' IP addresses had reached its logs when requests failed. It now replaces them with zeros[^3] |
| July 2020 | User agents are stored in anonymized form, and all UTM parameters are kept, not only the source[^3] |
| 2022 | Iron Brands joins as co-founder[^1] |
| December 7, 2023 | An AI chat is added to the dashboard[^4] |
| 2024 | A free plan is introduced.[^5] Pricing is revised and team roles arrive on April 27[^4] |
| July 4, 2024 | The Analyst role is added and the read-only role becomes Viewer[^4] |
| July 29, 2024 | "Funnels" are renamed goals, because it was not clear to some users that the steps did not always belong to one session[^4] |
| October 31, 2025 | Version 6 of the Stats API[^4] |
| October 28, 2026 | Script version 12 adds inline events, 404 detection and changed time on page. The company calls it its biggest script update[^4] |

Sites that load `latest.js` receive new script versions without doing anything, and now have version 13.[^7] If a number shifts around the end of October 2026, look at the script change before you look at your site.

## Who runs it

Simple Analytics B.V. is a self-funded company of three people: van Rossum, Brands and the engineer Aleksandar Ivanov.[^1]
