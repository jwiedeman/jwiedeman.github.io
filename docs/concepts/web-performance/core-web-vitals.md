---
title: "Core Web Vitals"
group: "Core Web Vitals"
order: 1
terms: ["Core Web Vitals"]
summary: "The three metrics, what counts as passing, where Google gets the numbers, and how much they matter in search."
recheck: 2027-05-01
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/vitals?hl=en
    quotes:
      - "LCP should occur within 2.5 seconds of when the page first starts loading"
      - "a good threshold to measure is the 75th percentile of page loads, segmented across mobile and desktop devices"
      - "Stable Core Web Vitals metrics won't change more than once per year"
      - "it does not provide the detailed, per-pageview telemetry that is often necessary to accurately diagnose, monitor, and quickly react to regressions"
  - url: https://developers.google.com/speed/docs/insights/v5/about
    quotes:
      - "LCP [0, 2500ms] (2500ms, 4000ms] over 4000ms"
      - "CLS [0, 0.1] (0.1, 0.25] over 0.25"
      - "INP [0, 200ms] (200ms, 500ms] over 500ms"
      - "the aggregation passes the Core Web Vitals assessment if the 75th percentiles of all three metrics are Good"
      - "If the aggregation has insufficient data for INP, then it will pass the assessment if both the 75th percentiles of LCP and CLS are Good"
      - "PSI will fall back to origin-level granularity, which encompasses all user experiences on all pages of the website"
      - "over the previous 28-day collection period"
  - url: https://web.dev/articles/inp?hl=en
    quotes:
      - "INP is the successor metric to First Input Delay (FID)"
  - url: https://developer.chrome.com/docs/crux/methodology?hl=en
    quotes:
      - "An exact number is not disclosed"
      - "Chrome on iOS."
      - "Other Chromium browsers (for example Microsoft Edge)."
      - "Sync their browser history."
      - "These identifiers are stripped from the URL in the CrUX dataset"
      - "A page must be publicly discoverable to be considered for inclusion in the CrUX dataset."
      - "to Chrome and the underlying platform APIs the entire experience is attributed to the initial page view"
  - url: https://developer.chrome.com/docs/crux/methodology/tools?hl=en
    quotes:
      - "Search Console groups URLs that provide similar experiences, Core Web Vitals data are shown aggregated by these page groups."
      - "The CrUX History API provides programmatic access to CrUX historical data by page or origin"
      - "from the past 40 weekly collection periods"
      - "CrUX Vis is a tool to visualize the CrUX History API data"
      - "the data is updated daily"
  - url: https://web.dev/articles/lab-and-field-data-differences?hl=en
    quotes:
      - "field data is what you should use to prioritize your efforts"
  - url: https://github.com/GoogleChrome/web-vitals
    quotes:
      - "onCLS(): Chromium"
      - "onINP(): Chromium, Firefox, Safari"
      - "onLCP(): Chromium, Firefox, Safari"
      - "they have no visibility into <iframe> content (not even same-origin iframes)"
      - "when importing from the attribution build, the metric objects will contain an additional attribution property"
  - url: https://developers.google.com/search/docs/appearance/page-experience
    quotes:
      - "Core Web Vitals are used by our ranking systems."
      - "Google Search always seeks to show the most relevant content, even if the page experience is sub-par."
      - "There is no single signal."
      - "Our core ranking systems generally evaluate content on a page-specific basis"
  - url: https://web.dev/blog/crux-experimental-soft-navs?hl=en
    quotes:
      - "Google's stable Core Web Vitals scores remain unchanged while these experimental versions are evaluated alongside them"
      - "starting with the October 2026 release"
      - "We aim to graduate from experimental in May of 2027, subject to feedback. Once graduated, Search Console will switch to use the new data."
      - "metrics for each soft navigation are also reported under the specific URL the user navigated to"
      - "For SPAs, Core Web Vitals will either improve or remain steady"
---

Core Web Vitals are three measurements Google takes from real Chrome visits: how fast the main content appears, how quickly the page reacts, and how much it jumps around.

| Metric | Measures | Good | Needs improvement | Poor |
|---|---|---|---|---|
| [LCP](doc:concepts/web-performance/lcp) | Loading | up to 2.5 s | up to 4 s | over 4 s |
| [INP](doc:concepts/web-performance/inp) | Response to clicks, taps and keys | up to 200 ms | up to 500 ms | over 500 ms |
| [CLS](doc:concepts/web-performance/cls) | Visual stability | up to 0.1 | up to 0.25 | over 0.25 |

These are the limits PageSpeed Insights applies.[^2] INP took the place of First Input Delay (FID), so advice that mentions FID is out of date.[^3] Google says it changes the stable metrics no more than once a year.[^1]

## What passing means

The number that counts is the 75th percentile, taken separately for mobile and desktop.[^1] Three visits in four must be at least that good. An average can look fine while the page still fails.

All three metrics have to be good. If there is too little INP data, LCP and CLS alone decide. If LCP or CLS lacks data, there is no verdict.[^2]

## Where the numbers come from

The public data is the Chrome User Experience Report (CrUX), which covers the last 28 days.[^2] So a fix takes four weeks to show in full. CrUX leaves out a lot:

- It counts only Chrome users who sync their history and meet a few other conditions. Chrome on iOS and other Chromium browsers such as Edge are not included.[^4]
- A page must be open to indexing and have enough visitors. Google does not say how many.[^4]
- Query strings are stripped, so `?id=1` and `?id=2` are reported as one page.[^4]

When a page has too little data, PageSpeed Insights shows figures for the whole site instead.[^2] Check which one you are reading before you start fixing that page.

## Which tool to use

| Question | Tool |
|---|---|
| Which groups of similar pages fail? | Core Web Vitals report in Search Console[^5] |
| How is this one page doing? | [PageSpeed Insights](https://pagespeed.web.dev/) |
| Did it get worse over time? | CrUX Vis, which charts the last 40 weekly periods of the CrUX History API[^5] |
| What exactly was slow, and for whom? | Your own measurement, with the `web-vitals` library |
| Will this change make it slower? | [Lighthouse](doc:concepts/web-performance/lighthouse-performance), before release |

If lab and field results disagree, set priorities by the field data.[^6] Use the lab to find the cause.

CrUX lacks the detail of single page views, so Google recommends collecting your own data too.[^1] The attribution build of `web-vitals` adds debugging details to each metric. LCP and INP can be collected in Chromium, Firefox and Safari, CLS only in Chromium. The library cannot see inside iframes, while CrUX can, so the two will not match exactly on pages with embeds.[^7]

## Effect on search ranking

Google's ranking systems use Core Web Vitals, generally page by page. Google also says that it shows the most relevant content even when the page experience is poor, and that there is no single page experience signal.[^8] Fix failing pages for the visitors, and do not expect good scores to lift weak content.

## Single-page apps: a change planned for May 2027

In a single-page app, moving between views does not load a new document, so CrUX has credited the whole visit to the first page.[^4] Since October 2026 it also publishes experimental versions that count each of these "soft navigations" under its own URL. The stable scores have not changed.

Google aims to make the new versions standard in May 2027, and Search Console will then switch to them. It expects scores for single-page apps to improve or hold steady.[^9] Note the date in your reports, or the jump will look like the result of your own work.
