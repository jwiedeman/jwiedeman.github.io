---
title: "Lighthouse"
group: "Other measurements"
order: 4
terms: ["Lighthouse"]
summary: "How the performance score is calculated, why it changes between runs, and what it does not tell you."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/lighthouse/performance/performance-scoring?hl=en
    quotes:
      - "In general, only metrics contribute to your Lighthouse Performance score, not the results of Opportunities or Diagnostics."
      - "First Contentful Paint 10% Speed Index 10% Largest Contentful Paint 25% Total Blocking Time 30% Cumulative Layout Shift 25%"
      - "taking a score from 99 to 100 needs about the same amount of metric improvement that would take a 90 to 94"
      - "the 8th percentile becomes a score of 90 (the good/green control point)"
      - "50 to 89 (orange): Needs Improvement"
      - "The Performance score is a weighted average of the metric scores."
      - "Browser extensions that inject JavaScript and add/modify network requests"
  - url: https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint?hl=en
    quotes:
      - "0–1.8 Green (fast)"
      - "0–0.9 Green (fast)"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/metrics/speed-index.js
    quotes:
      - "Speed Index shows how quickly the contents of a page are visibly populated."
      - "p10: 3387, median: 5800,"
      - "p10: 1311, median: 2300,"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/metrics/largest-contentful-paint.js
    quotes:
      - "p10: 2500, median: 4000,"
      - "p10: 1200, median: 2400,"
  - url: https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time?hl=en
    quotes:
      - "0–200 Green (fast)"
      - "0–150 Green (fast)"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/metrics/cumulative-layout-shift.js
    quotes:
      - "p10: 0.1, median: 0.25,"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md
    quotes:
      - "Records an unthrottled page load, then models network latency, throughput, and CPU slowdown mathematically"
      - "| **Mobile** | **Simulated throttling (default)** | Simulated Slow 4G (`150 ms` TCP RTT, `1,638.4 Kbps` throughput) | Simulated **4x** slowdown |"
      - "timings do not match the scaled metric values in the Lighthouse report"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md
    quotes:
      - "The median Lighthouse score of 5 runs is twice as stable as 1 run."
      - "Lighthouse performance scores will change due to inherent variability in web and network technologies, even if there hasn't been a code change."
  - url: https://developers.google.com/speed/docs/insights/v5/about
    quotes:
      - "PageSpeed also runs in a Google datacenter"
      - "having good lab data does not necessarily mean real-user experiences will also be good"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/metrics/interaction-to-next-paint.js
    quotes:
      - "supportedModes: ['timespan'],"
  - url: https://developer.chrome.com/blog/lighthouse-13-0?hl=en
    quotes:
      - "in Lighthouse 13 we are removing the old audits from both the report and the underlying JSON"
      - "There are no changes to the performance scoring in this version of Lighthouse"
      - "render-blocking-insight render-blocking-resources"
      - "Lighthouse is available in Chrome DevTools, npm (as a Node module and a CLI tool), and as a browser extension (in Chrome and Firefox). It also powers several Google services, including PageSpeed Insights."
      - "Published: Oct 10, 2025"
      - "It will land in Chrome stable in Chrome 143."
---

Lighthouse loads a page once on a simulated device and scores it. The performance score sums up five measurements. It is a test for developers, not a record of what visitors experience: a good lab result does not mean that real visits are good.[^9] For that, look at [Core Web Vitals](doc:concepts/web-performance/core-web-vitals).

You find it in Chrome DevTools, on the command line, as a browser extension and inside PageSpeed Insights.[^11]

## How the score is made

The score is a weighted average of five results.[^1]

| Measurement | Weight | Scores 90 on mobile at | Scores 90 on desktop at |
|---|---|---|---|
| [Total Blocking Time](doc:concepts/web-performance/tbt) | 30% | 200 ms | 150 ms[^5] |
| [LCP](doc:concepts/web-performance/lcp) | 25% | 2.5 s | 1.2 s[^4] |
| [CLS](doc:concepts/web-performance/cls) | 25% | 0.1 | 0.1[^6] |
| [FCP](doc:concepts/web-performance/fcp) | 10% | 1.8 s | 0.9 s[^2] |
| Speed Index | 10% | 3.4 s | 1.3 s[^3] |

Speed Index is how quickly the visible part of the page fills in.[^3] A score of 90 and above is good, 50 to 89 needs improvement, and lower is poor.[^1]

Only these five count. The list of suggestions below them adds nothing to the score by itself, so clearing a warning may not move it.[^1] [INP](doc:concepts/web-performance/inp) is missing because it needs someone to click: Lighthouse reports it only in timespan mode, where you use the page during the test.[^10]

Do not chase 100. Going from 99 to 100 takes about as much improvement as going from 90 to 94.[^1]

## Why the score changes between runs

Scores move even when the code does not.[^8] Ads, A/B tests, server load, browser extensions and other programs on your computer all play a part. To get a number you can compare:

- Run it five times and take the median, which is twice as stable as a single run.[^8]
- Extensions can change the result.[^1] Use an incognito window, where they stay off unless you have allowed them.
- Always test from the same place. PageSpeed Insights runs in a Google data center,[^9] so its results will differ from those of your laptop.

By default the slow phone is calculated, not real. Lighthouse loads the page at full speed and then works out how long it would have taken on slow 4G with a processor four times slower. The trace it saves will therefore not match the times in the report.[^7]

## Old audit names

Lighthouse 13, released in October 2025 and built into Chrome from version 143, removed many audits from the report and the JSON and replaced them with "insights". `render-blocking-resources`, for example, became `render-blocking-insight`. Scoring did not change.[^11] Scripts and dashboards that look up an old name find nothing, so check them after an upgrade. To make a build fail on a bad result, see [performance budgets](doc:concepts/web-performance/web-vitals-budget).
