---
title: "Page speed and rankings"
group: "Site health"
order: 1
summary: "How much speed counts in Google's ranking, which measurements count, and when a slow server limits crawling."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "Core Web Vitals are used by our ranking systems."
      - "trying to get a perfect score just for SEO reasons may not be the best use of your time"
      - "But for many queries, there is lots of helpful content available."
      - "Google Search always seeks to show the most relevant content, even if the page experience is sub-par."
      - "Our core ranking systems generally evaluate content on a page-specific basis"
      - "However, we do have some site-wide assessments."
      - "or third-party tools doesn't guarantee that your pages will rank at the top of Google Search results"
  - url: https://developers.google.com/search/docs/appearance/core-web-vitals
    quotes:
      - "Core Web Vitals is a set of metrics that measure real-world user experience for loading performance, interactivity, and visual stability of the page."
  - url: https://developers.google.com/search/blog/2010/04/using-site-speed-in-web-search-ranking
    quotes:
      - "we've decided to take site speed into account in our search rankings"
  - url: https://developers.google.com/search/blog/2018/01/using-page-speed-in-mobile-search
    quotes:
      - "starting in July 2018, page speed will be a ranking factor for mobile searches"
      - "will only affect pages that deliver the slowest experience to users and will only affect a small percentage of queries"
      - "that signal was focused on desktop searches"
  - url: https://developers.google.com/search/blog/2021/11/bringing-page-experience-to-desktop
    quotes:
      - "update we rolled out on mobile between June and August 2021"
      - "The rollout will be complete by the end of March 2022."
      - "has replaced FID as a part of Core Web Vitals"
  - url: https://developers.google.com/crawling/docs/crawl-budget
    quotes:
      - "If the site slows down (latency increases or response times become longer), or responds with server errors (5xx HTTP status codes)"
      - "the limit goes down and Google crawls less"
      - "Large sites (1 million+ unique pages) with content that changes moderately often (once a week)"
      - "Medium or larger sites (10,000+ unique pages) with very rapidly changing content (daily)"
      - "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed"
  - url: https://developers.google.com/search/blog/2020/11/search-console-crawl-stats-report
    quotes:
      - "total download size and average response time"
  - url: https://developers.google.com/speed/docs/insights/v5/about
    quotes:
      - "The lab data is based on a simulated load of a page on a single device and fixed set of network conditions."
      - "At the top of the section are scores for each category, determined by running Lighthouse"
      - "Both data sources represent trailing 28-day periods."
---

Speed counts, but relevance counts more. Google's ranking systems use [Core Web Vitals](doc:concepts/web-performance/core-web-vitals), and Google still shows the most relevant content even when the experience is poor.[^1] Google adds that a good experience can help on the many searches with plenty of helpful content to choose from,[^1] so expect speed to matter most between pages that answer equally well.

## Which numbers count

Core Web Vitals measure real visits,[^2] not a test run. The [Lighthouse](doc:concepts/web-performance/lighthouse-performance) score in PageSpeed Insights comes from a simulated load on one device with fixed network conditions.[^8] Use it to find causes, and judge by the field data.

Google says good results in its reports do not guarantee a high position, and that chasing a perfect score for SEO alone may not be the best use of your time.[^1] Once a page passes all three metrics, spend the effort on content.

Assessment is generally page by page, with some site-wide parts.[^1] So start with the templates that bring in search traffic, not with the home page out of habit.

## Is speed why a page dropped?

Probably not, if nothing about the page's speed changed. Work through this order:

1. In Search Console, see whether the drop is in position, or only in impressions or clicks.
2. Open the Core Web Vitals report around the same dates. Chrome's field data covers a trailing 28 days,[^8] so a sudden slowdown shows up gradually. If the page's group did not move from good to poor, look elsewhere: content, competitors, or a [change in indexing](doc:concepts/seo/crawl-errors).
3. If it did move, find the metric that failed and fix that one: [LCP](doc:concepts/web-performance/lcp), [INP](doc:concepts/web-performance/inp) or [CLS](doc:concepts/web-performance/cls).

## When a slow server limits crawling

This is separate from ranking, and concerns the server more than the page's design. When responses get slower or return errors, Google lowers its limit and crawls less.[^6] New and changed pages then take longer to appear.

Most sites never notice. Google aims its crawl budget advice at sites with over a million pages that change about weekly, sites with over 10,000 pages that change daily, and sites where many URLs are "Discovered - currently not indexed".[^6] The Crawl Stats report in Search Console charts the average response time.[^7] If it climbs while crawl requests fall, work on [server response time](doc:concepts/web-performance/ttfb).

## How the signal has changed

| When | What Google announced |
|---|---|
| April 2010 | Site speed enters ranking,[^3] at first aimed at desktop searches[^4] |
| July 2018 | Speed counts on mobile, for the slowest pages and a small share of searches[^4] |
| June to August 2021 | Page experience, with Core Web Vitals, on mobile[^5] |
| February to March 2022 | The same on desktop[^5] |
| March 2024 | INP replaces FID[^5] |

Advice that still tells you to improve FID is out of date.
