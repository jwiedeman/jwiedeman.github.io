---
title: Timeline
summary: Fathom began in 2018 as an open-source project by Paul Jarvis and Danny van Kooten, became a hosted service run by Jarvis and Jack Ellis, and has belonged to Ellis alone since December 2024.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/about
    quotes:
      - "That screenshot was posted for fun, but it spread like wildfire. Soon hundreds of people were offering to pay us for the real thing. So, we built it. First as an open-source project"
      - "2018 The year we started"
      - "Fathom Analytics is run by Jack Ellis (developer and teacher). We're based in Canada"
      - "proudly bootstrapped (zero investors)"
      - "have a small team of remote employees"
  - url: https://dannyvankooten.com/stepping-down-fathom-maintainer/
    quotes:
      - "Published by Danny van Kooten on March 18, 2019."
      - "Less than a year ago, Paul Jarvis and I started working on Fathom"
      - "Paul is now joined by Jack Ellis with whom he will be continuing the project."
      - "After my departure, the open-source version of Fathom was discontinued."
  - url: https://usefathom.com/changelog/oct2019-v2
    quotes:
      - "New dashboard with several new features, including: event tracking, live visitor details, weekly email reports, dashboard sharing"
      - "Oct 1, 2019 Back to changelog"
  - url: https://usefathom.com/changelog/nov2020-ddos
    quotes:
      - "Most of this month, we were dealing with a malicious DDoS attack."
      - "Nov 1, 2020 Back to changelog"
  - url: https://usefathom.com/changelog/jun2021-v3-launch
    quotes:
      - "We launched a new version of Fathom (formerly known as V3)"
      - "Jun 1, 2021 Back to changelog"
  - url: https://usefathom.com/changelog/oct2021-eu-isolation
    quotes:
      - "Launched EU Isolation."
      - "Oct 1, 2021 Back to changelog"
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "As of Oct 25, 2023, we no longer support trackGoal for new goals/events."
  - url: https://usefathom.com/blog/acquired
    quotes:
      - "with me taking full control of the company as of 1st December 2024 and Paul exiting the company"
      - "I, Jack Ellis, the technical cofounder of Fathom Analytics, am the person who acquired it."
  - url: https://usefathom.com/docs/start/measurement
    quotes:
      - "In early 2026, we rebuilt our analytics engine from the ground up."
      - "Previously, bounce detection used a 30-minute window."
      - "Previously, only the landing pageview carried the referrer."
      - "it missed the last page of every session entirely"
      - "your bounce rates will generally be lower"
      - "You'll see lower Direct/Unknown traffic"
  - url: https://usefathom.com/changelog/mar2026-analytics-rebuild
    quotes:
      - "Your dashboard is now powered by an entirely new analytics engine."
      - "Mar 4, 2026 Back to changelog"
  - url: https://usefathom.com/api/v1/events
    quotes:
      - "This endpoint was removed on 24 September 2026 and now returns 410 Gone."
  - url: https://usefathom.com/changelog/teams
    quotes:
      - "Until now, a Fathom account had one login."
      - "Nov 25, 2026"
  - url: https://github.com/usefathom/fathom
    quotes:
      - "Fathom Lite is a previous and open-source version of Fathom Analytics"
      - "While we are no longer adding features to this Lite version, we will be continuing to maintain it long-term and fix any bugs that come up."
      - "✗ Uses cookies"
      - "MIT licensed. Fathom and Fathom logo are trademarks"
      - "✗ Self-hosted; you run servers and updates"
  - url: https://usefathom.com/terms
    quotes:
      - "a legally binding contract between you"
      - "Conva Ventures Inc. (the \"Company\", \"us\", \"we\", or \"our\")"
---

| Date | Event |
|---|---|
| 2018 | A screenshot of an imagined simple dashboard, posted for fun, brings hundreds of offers to pay. It is built first as an open-source project,[^1] by Paul Jarvis and Danny van Kooten[^2] |
| March 2019 | Van Kooten announces he is leaving; Jack Ellis has joined Jarvis[^2] |
| October 2019 | Version 2 of the hosted service, with events, email reports and shared dashboards[^3] |
| November 2020 | A DDoS attack takes up most of the month[^4] |
| June 2021 | Version 3[^5] |
| October 2021 | EU Isolation: [visitors from the EU are processed there](doc:fathom-analytics#data-location)[^6] |
| October 25, 2023 | `trackEvent` and event names replace `trackGoal` and goal codes for anything new[^7] |
| December 1, 2024 | Ellis buys out Jarvis, who retires, and takes full control[^8] |
| March 2026 | A rebuilt analytics engine[^10] |
| September 24, 2026 | The API endpoints that managed events by goal code stop working[^11] |
| November 25, 2026 | Teams. Until then an account had one login[^12] |

## The 2026 break in the numbers

The rebuild changed what the metrics mean, so be careful when you compare reports from before and after it.[^9] Bounce rate used to end a visit after 30 minutes and now uses the whole day, which lowers it. Referrers used to be recorded for the landing page only and now cover the whole visit, which shrinks "Direct/Unknown". Time on site now includes the last page. [How the metrics work today](doc:fathom-analytics/troubleshoot/common-problems#numbers-differ-from-google-analytics) is on the problems page.

## Who runs it

Ellis runs the company from Canada with a small remote team and no outside investors.[^1] The contract in its terms is with Conva Ventures Inc.[^14]

## The open-source version

The 2018 project is still on GitHub as Fathom Lite, under the MIT license. Fathom says it adds no features to it but will go on fixing bugs.[^13] Van Kooten describes it as discontinued.[^2] Do not take it for a self-hosted copy of the paid product: you run the server yourself, and it uses cookies.[^13]
