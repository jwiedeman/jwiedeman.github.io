---
title: Timeline
summary: "Clicky launched in November 2006, moved from getclicky.com to clicky.com in 2012, went cookie-free by default in March 2022, and added Google sign-in, a browser extension and an MCP server in 2026."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/blog/clicky-turns-20
    quotes:
      - "It was November 28, 2006, when Clicky was publicly launched in beta at clicky.roxr.net."
      - "The next day, after seeing such strong interest, we registered getclicky.com"
      - "still be fully bootstrapped and independent"
      - "a team that's almost always been 3 people or less"
      - "early 2027 we'll have AI summaries of any report or website, AI agent tracking"
  - url: https://clicky.com/blog/new-feature-sub-user-accounts
    quotes:
      - "June 24, 2010"
  - url: https://clicky.com/blog/enforcing-page-view-limits
    quotes:
      - "March 7, 2011"
      - "once you are over the 20% buffer, tracking for your sites will be disabled until the end of the month"
  - url: https://clicky.com/blog/heatmaps
    quotes:
      - "October 14, 2012"
      - "heatmaps, and on-site analytics"
  - url: https://clicky.com/blog/getclicky-no-more
    quotes:
      - "December 19, 2012"
      - "You do NOT need to update your tracking code, because getclicky.com isn't going anywhere."
      - "we are using it indefinitely for tracking"
  - url: https://clicky.com/blog/html5-history-api-tracking
    quotes:
      - "April 30, 2014"
      - "Clicky will now automatically track calls to both pushState and replaceState"
      - "We've removed replaceState() from being auto-tracked"
  - url: https://clicky.com/blog/personal-data-management-tools-for-gdpr-requests
    quotes:
      - "May 25, 2018"
      - "by May 25 we are releasing tools to help you find and then export or delete personal data"
  - url: https://clicky.com/help/faq/tracking/no-visitors
    quotes:
      - "Inline site ID definitions were the default style through July 2021"
  - url: https://clicky.com/blog/cookie-free-privacy-friendly-tracking-web-analytics
    quotes:
      - "March 21, 2022"
      - "our tracking is now 100% cookie-free by default"
      - "we've been anonymizing IP addresses since GDPR became law"
      - "We're killing third party cookies entirely now"
  - url: https://clicky.com/blog/anti-adblock-reverse-proxy-tracking
    quotes:
      - "May 19, 2023"
      - "along with IPv6 support, have been amongst our most requested features"
  - url: https://clicky.com/blog/sign-in-with-google
    quotes:
      - "April 1, 2026"
  - url: https://clicky.com/blog/api-post-userkey
    quotes:
      - "November 3, 2026"
      - "we are deprecating username/password authentication for all APIs today"
  - url: https://clicky.com/blog/chrome-firefox-browser-extension
    quotes:
      - "November 11, 2026"
      - "we're releasing the Clicky browser extension for both Chrome and Firefox"
  - url: https://clicky.com/blog/agent-ready-analytics-mcp-markdown
    quotes:
      - "November 19, 2026"
      - "The centerpiece is the Clicky MCP server."
order: 1
---

| Date | Event |
|---|---|
| November 28, 2006 | Public beta opens at `clicky.roxr.net`. The makers register `getclicky.com` the next day[^1] |
| June 2010 | Sub-user accounts arrive[^2] |
| March 2011 | Clicky starts enforcing page view limits by the month, with the same 20% buffer as today[^3] |
| October 2012 | Heatmaps and on-site analytics launch[^4] |
| December 2012 | The website moves to `clicky.com`. Tracking stays on `getclicky.com`, so old code keeps working[^5] |
| April 2014 | `history.pushState()` navigation is tracked automatically. `replaceState()` was included at first and removed a week later[^6] |
| May 25, 2018 | The Personal Data tool ships on the day GDPR takes effect.[^7] IP addresses have been anonymized since about then[^9] |
| July 2021 | Last month in which inline site IDs are the default style. Newer code needs no `unsafe-inline` in a content security policy[^8] |
| March 21, 2022 | Tracking becomes cookie-free by default, and the third-party cookie that followed visitors across a customer's domains is retired[^9] |
| May 2023 | Reverse-proxy tracking and IPv6 support[^10] |
| April 1, 2026 | Sign in with Google[^11] |
| November 3, 2026 | A user API key and POST requests. Username and password authentication for the APIs is deprecated, with no removal date[^12] |
| November 11, 2026 | Browser extension for Chrome and Firefox[^13] |
| November 19, 2026 | MCP server, markdown output and installable agent skills[^14] |

## Who runs it

In December 2026 Roxr called Clicky "fully bootstrapped and independent" and said the team has almost always been three people or fewer. For early 2027 it has promised AI summaries and tracking of AI agents as visitors.[^1]

## What the name change left behind

People still say "GetClicky" because of the first domain. The tracking code and server-side endpoint still use `getclicky.com`, which Clicky said in 2012 it would keep for tracking indefinitely,[^5] so seeing that host on a site does not mean its code is old.
