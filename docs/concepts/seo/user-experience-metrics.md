---
title: "User experience metrics"
group: "Measuring"
order: 8
summary: Monitor Core Web Vitals, engagement rate, bounce rate, and interaction signals in GA4 and CrUX to improve both user experience and organic search.
status: imported
---

## The Connection Between UX Metrics and Rankings

Google confirmed in 2021 that page experience signals, including Core Web Vitals, are ranking factors. While content relevance still dominates, UX metrics serve as tiebreakers between pages of similar quality. More importantly, poor UX metrics create secondary SEO damage: high bounce rates reduce engagement signals, slow pages get crawled less frequently, and frustrated users do not convert or link to your content.

## Core Web Vitals: The SEO-Critical Three

### Largest Contentful Paint (LCP)

Measures loading performance. The largest visible element (hero image, heading block, video poster) must render within 2.5 seconds for a "Good" rating. Pages with LCP above 4 seconds are rated "Poor" and are at a ranking disadvantage.

Check LCP in: Google Search Console (Core Web Vitals report), PageSpeed Insights, Chrome DevTools Performance panel, and CrUX dashboard in Looker Studio.

### Interaction to Next Paint (INP)

Replaced First Input Delay (FID) in March 2024 as the responsiveness metric. INP measures the latency of all user interactions throughout the page lifecycle, not just the first one. Target: under 200ms for "Good." Common causes of poor INP: heavy JavaScript execution blocking the main thread, third-party scripts (chat widgets, ad platforms, analytics), and complex DOM updates triggered by user interactions.

### Cumulative Layout Shift (CLS)

Measures visual stability. Layout shifts that occur without user interaction frustrate users and signal poor page quality. Target: under 0.1 for "Good." Fix CLS by setting explicit width and height on images and iframes, reserving space for ads and dynamic content, avoiding inserting content above existing content after initial render, and using CSS `content-visibility` carefully.

## GA4 Engagement Metrics for SEO

### Engagement Rate

GA4's engagement rate is the inverse of bounce rate. An engaged session lasts 10+ seconds, has 2+ page views, or includes a conversion event. Average engagement rate across all industries is approximately 55-65%. Pages with engagement rates below 40% need investigation.

### Bounce Rate

GA4's bounce rate is the percentage of non-engaged sessions. Unlike Universal Analytics, this metric accounts for time spent, so a user who reads a blog post for 3 minutes and leaves still counts as "engaged" rather than a bounce. A high GA4 bounce rate (above 60%) on content pages signals genuine disengagement.

### Pages Per Session

For sites where multi-page journeys matter (ecommerce, documentation), track pages per session segmented by landing page. SEO landing pages that generate fewer than 1.5 pages per session may have weak internal linking or poor content-to-intent matching.

## CrUX: Google's Real User Data

The Chrome User Experience Report (CrUX) contains real-world performance data from Chrome users who have opted in. This is the data Google actually uses for ranking decisions. Access it via:

- **PageSpeed Insights**: Shows CrUX data for individual URLs and origin-level
- **CrUX Dashboard** (Looker Studio): Historical trends over 25 months
- **BigQuery**: Raw CrUX dataset for custom analysis
- **CrUX API**: Programmatic access for monitoring dashboards

Prioritize fixing pages where CrUX shows "Poor" ratings, because these are the metrics Google uses, not your lab test results.

## Building a UX-SEO Dashboard

Track these metrics together on a single dashboard for each key landing page:

| Metric | Source | Target |
|---|---|---|
| LCP | CrUX / GSC | Under 2.5s |
| INP | CrUX / GSC | Under 200ms |
| CLS | CrUX / GSC | Under 0.1 |
| Engagement rate | GA4 | Above 55% |
| Avg engagement time | GA4 | Above 1 minute |
| Organic CTR | GSC | Above position-expected CTR |
| Conversion rate (organic) | GA4 | Baseline + improvement trend |

## Prioritization Framework

Not all UX improvements have equal SEO impact. Prioritize fixes using this framework:

1. **Pages with "Poor" CrUX ratings AND high organic traffic**: These pages are actively losing ranking potential
2. **Pages ranking positions 4-10 with below-average engagement**: UX improvements here can push you into top 3 positions
3. **High-impression, low-CTR pages**: Improve title tags and meta descriptions, which are the UX of search results themselves
4. **New pages targeting competitive keywords**: Launch with optimized UX from day one rather than fixing later

Review these metrics monthly alongside your organic traffic trends. Improvements in UX metrics typically take 28-60 days to manifest as ranking changes after Google recrawls and reprocesses your pages.
