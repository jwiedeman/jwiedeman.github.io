---
title: "Reporting delays"
group: "When data is missing or wrong"
order: 11
summary: "How soon a new event should show up on each tool's live screen, and what to check when it does not."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-basics
    quotes:
      - "Events appear in realtime reports seconds after they have been sent"
      - "of time ranging from the present moment to 30 minutes ago (up to 60 minutes for"
      - "Realtime reports support a limited subset of dimensions and"
  - url: https://experienceleague.adobe.com/en/docs/analytics/components/real-time-reporting/realtime
    quotes:
      - "The real-time data reported is less than two minutes latent and auto-updates on a minute-by-minute basis."
      - "View up to 2 hours of historical real-time data"
      - "Keep in mind that eVars (conversion metrics) are not supported, since there is no concept of persistence."
      - "Create up to 3 real-time reports per report suite"
      - "you will experience an additional 5-10 minutes of latency in Adobe Analytics"
  - url: https://matomo.org/faq/how-to/faq_41/
    quotes:
      - "The Visits Log, Real-time Visits, and the Real-time Map are updated in real-time."
      - "Reports for today are processed every 15 minutes (900 seconds)."
      - "Today reports are updated every 6 hours."
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "It includes all visitors who have loaded a page in the last 5 minutes."
  - url: https://experienceleague.adobe.com/en/docs/analytics/technotes/latency
    quotes:
      - "You can typically expect to see complete data in reports 2 hours after data is collected."
      - "It does not affect data collection; data is still collected for a working implementation"
      - "Unexpected traffic spike"
      - "It is the most common cause of latency."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon
    quotes:
      - "the data is transmitted asynchronously when the user agent has an opportunity to do so"
      - "In many situations, especially on mobile, the browser will not fire these events."
      - "The most reliable way to do this is to send the data on the visibilitychange event"
---

A tool's live screen and its ordinary reports are filled separately. The live screen should show a new event within seconds or a couple of minutes. If it does not, waiting rarely helps: the event was not sent, or it went somewhere else. If the live screen has it and a report does not, the report is still processing.

This page is for checking a tag you have just changed. To decide when a day's figures are final enough to load or publish, see [stale data](doc:concepts/tracking/data-freshness).

## What each live screen shows

| Tool | Appears within | Looks back | Left out |
|---|---|---|---|
| Google Analytics 4[^1] | Seconds | 30 minutes, or up to 60 on 360 | Many dimensions and metrics |
| Adobe Analytics[^2] | 2 minutes, or 5 to 10 more for hits shared with Adobe Target through its A4T integration | Up to 2 hours | eVars. An administrator sets the reports up first, three at most per report suite |
| Matomo[^3] | Real time in the Visits Log | Not stated | Totals. Ordinary reports for today are updated every 6 hours on Matomo Cloud, and every 15 minutes by default on a server of your own |
| Plausible[^4] | Not stated | Current visitors: a page load in the last 5 minutes | |

A missing eVar in Adobe's live report is therefore no sign of a fault. The same goes for a custom dimension that GA4's live report does not offer.

## Find where the event stopped

Work from the browser outward and stop at the first step that fails.

1. **The request.** Open the browser's network panel, trigger the event and look for the request to the vendor. Give it time: in our test in December 2026, Google's gtag.js held a click event for about five seconds before sending it. If no request goes out, the problem is on the page. See [events not firing](doc:concepts/tracking/events-not-firing).
2. **The destination.** Read the property or site ID in the request. Sending to a test property while watching the live one is an easy mistake to make after a release.
3. **Consent.** Accept the banner and try again. Then refuse it, and check that what happens is what you intended.
4. **The live or debug screen.** For GA4, use DebugView; [debugging GA4](doc:google-analytics/troubleshoot/debugging) explains how. On a busy site your own event is hard to pick out of the live report.
5. **Filters.** If the event reaches the debug screen but never a report, look for a filter that removes office or developer traffic, which is probably you.
6. **The ordinary report.** Look again after the normal processing time. For Adobe Analytics, that is typically two hours.[^5]

## Events that arrive late

Some events are late by design. Data sent with `sendBeacon`, the usual method when someone leaves a page, goes out when the browser has an opportunity.[^6] Events tied to the page closing may never be sent, above all on phones, where people switch to another app instead of closing the tab. MDN recommends sending on `visibilitychange` instead.[^6]

Delay at the vendor is the other possibility. In Adobe Analytics the most common cause is more traffic than was expected or contracted for. Collection continues meanwhile, so nothing is lost.[^5] Look at the vendor's status page before you change a tag that worked yesterday. A fix made during an outage often leaves the site with two tags.

## What the live screen cannot tell you

Use it to answer "is it arriving?". Do not use it to compare campaigns, to check totals against another tool, or to judge a launch by its first hour. It covers a short window with few dimensions.
