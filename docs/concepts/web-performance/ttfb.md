---
title: "Time to First Byte (TTFB)"
group: "Other measurements"
order: 1
terms: ["Time to First Byte", "TTFB"]
summary: "What TTFB includes, how to tell redirects from a slow server or a missed cache, and what to fix first."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/ttfb?hl=en
    quotes:
      - "TTFB is a metric that measures the time between starting navigating to a page and when the first byte of a response begins to arrive."
      - "TTFB is the sum of the following request phases: Redirect time Service worker startup time (if applicable) DNS lookup Connection and TLS negotiation Request, up until the point at which the first byte of the response has arrived"
      - "Good TTFB values are 0.8 seconds or less, and poor values are greater than 1.8 seconds."
      - "Because TTFB isn't a Core Web Vitals metric, it's not absolutely necessary that sites meet the \"good\" TTFB threshold"
      - "The 103 Early Hints counts as the \"first bytes\"."
  - url: https://developer.chrome.com/docs/performance/insights/document-latency?hl=en
    quotes:
      - "It took more than 600ms for the server to respond to the request."
      - "This is because TTFB includes the time to do DNS lookup and handle redirects as well as the server response time."
  - url: https://web.dev/articles/optimize-ttfb?hl=en
    quotes:
      - "lab-based tools are often measured using the final URL therefore missing this extra delay"
      - "When field TTFB is much larger than lab TTFB this indicates issues that aren't apparent in the lab run, such as use of server-side caching, redirects, or network differences."
      - "this can be ignored through the use of unique query string parameters for analytics measurement"
      - "even a short caching time can result in noticeable performance gains for busy sites"
      - "it can mask a slow backend making diagnosing long TTFBs harder since testing a cached page often shows no TTFB issues"
      - "The Server-Timing response header can be used in your application backend to measure distinct backend processes that could contribute to high latency."
      - "data from the Server-Timing response header is visualized in the Timings panel of the Network tab in Chrome DevTools"
      - "While this is not appropriate for personalized content"
      - "users located far from your origin server may still experience high TTFB in the field"
      - "Ensure the URL provided to advertisers or newsletters is the correct final URL"
      - "WordPress performance is impacted by the number and quality of plugins, or what themes are used"
      - "hosting should be the first thing you consider"
  - url: https://developer.chrome.com/docs/devtools/network/reference?hl=en
    quotes:
      - "To view the timing breakdown of a request: Select a request under the Name column in the Requests table. Open the Timing tab."
  - url: https://curl.se/libcurl/c/CURLINFO_STARTTRANSFER_TIME.html
    quotes:
      - "When a redirect is followed, the time from each request is added together."
---

TTFB is the time from the start of a visit until the first byte of the page arrives. Good is 0.8 seconds or less, and over 1.8 seconds is poor. It is not a Core Web Vital, so missing the target is acceptable if [LCP](doc:concepts/web-performance/lcp) is still good.[^1]

## More than server time

TTFB adds up redirects, service worker startup, the DNS lookup, the connection and the wait for the server.[^1] A fast server can still have a poor TTFB.

Tools do not all measure the same thing. Lighthouse and Chrome DevTools flag a server response over 600 ms, which leaves out DNS and redirects.[^2] If a server sends an early response (103 Early Hints), that counts as the first byte, so the page looks faster than the server is.[^1]

## Find the cause

Lab tools often test the final address and so miss redirects. If real visitors get a much worse TTFB than the lab, suspect redirects, caching or distance.[^3]

This command separates redirects from the rest. `time_starttransfer` includes everything up to the first byte, redirects too.[^5]

```bash
curl -s -L -o /dev/null -w '%{num_redirects} redirects, %{time_redirect}s redirecting, first byte at %{time_starttransfer}s\n' http://example.com/
```

Run it for the addresses people really click: the ad link, the newsletter link, the version without `https://` or `www`. Then run it twice on a rarely visited page. A slow first result and a fast second one mean that the cache hides a slow server.

To see which part of the server is slow, have it send a `Server-Timing` header with the time spent on, say, the database. Chrome DevTools shows it in the Network panel:[^3] select the page request and open the Timing tab.[^4]

## Fix it, in this order

1. **Remove redirects.** Link to the final address in your menus, ads and newsletters.[^3]
2. **Cache the HTML on a CDN.** This also helps visitors far from your server. Even a short cache time helps a busy site.[^3] Pages that differ per visitor, such as a cart, must stay out of it.[^3] See [caching](doc:concepts/web-performance/caching).
3. **Ignore tracking parameters in the cache.** Every new `utm_` or click ID can look like a new page to the CDN and send the visitor to the slow server.[^3] That includes ad clicks you pay for. Look for the cache key or query string setting.
4. **Speed up the server.** It comes last here because it is the most work, but Google says to consider hosting before anything else. On WordPress, look at plugins and the theme next.[^3]
