---
title: "Common tracking problems"
group: "When data is missing or wrong"
order: 1
summary: "Start here when a number looks wrong: a short set of checks that sorts the symptom and sends you to the page with the fix."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference
    quotes:
      - "The Measurement Protocol doesn't return an error code if the payload is malformed"
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To save requests across page loads, check the Preserve log checkbox on the Network panel."
---

Every tracking fault sits at one of three points: the browser never sent the hit, it sent the wrong one, or the tool received it and shows something you did not expect. Find out which before you change a tag.

## Do the action once and watch

1. Open the browser's developer tools on the **Network** tab and tick **Preserve log**, so that requests survive a page change.[^2]
2. Accept the cookie banner, then do the thing that is miscounted, once.
3. Filter for the tool's collection address and count the requests that carry the event.

| You see | Meaning | Go to |
|---|---|---|
| No request | The hit is not sent, at least not in your browser | [Events not firing](doc:concepts/tracking/events-not-firing) |
| One request, right values | Collection works for you. Others may be lost, or the report counts differently | [Missing data](doc:concepts/tracking/missing-data), [tools that disagree](doc:concepts/tracking/data-discrepancies) |
| One request, wrong or empty values | The page gave the tag bad data | [Data layer problems](doc:concepts/tracking/data-layer-issues) |
| Two or more requests for the same event | Double counting, unless they go to different accounts | [Duplicate events](doc:concepts/tracking/duplicate-events) |
| Requests to an account you do not know | Two setups on one page | [Tag conflicts](doc:concepts/tracking/tag-conflicts) |

A successful request proves delivery, not acceptance. Google's Measurement Protocol, for example, returns no error code even when the payload is malformed.[^1] Confirm the event in the tool's own debug or live view.

## Or start from the report

| Symptom | Likely causes |
|---|---|
| Dropped to zero on one day | A release, a container version, a changed ID or a new security header. See [below](#compare-the-date-with-what-changed) |
| Fell by a steady share on one day | A new cookie banner, or a template that lost its tag. [Missing data](doc:concepts/tracking/missing-data) |
| Always lower than the shop's own count | Blockers, refused consent, unfinished returns from payment. [Missing data](doc:concepts/tracking/missing-data) |
| Doubled on one day | A second copy of the tag. [Duplicate events](doc:concepts/tracking/duplicate-events) |
| Jumped in one city, browser or source | [Bot traffic](doc:concepts/tracking/bot-traffic) |
| Only today is low | [Processing delay](doc:concepts/tracking/real-time-reporting-delays) |
| Your own domain or a payment site appears as the source | [Cross-domain tracking](doc:concepts/tracking/cross-domain-tracking) |
| The ad platform reports more sales than analytics | [Conversion counts that differ](doc:concepts/tracking/conversion-mismatch) |
| Email addresses in page URLs | [Personal data in analytics](doc:concepts/consent-and-privacy/pii-exposure). Treat this one as urgent |

## Compare the date with what changed

Plot the number by day. A sudden step means somebody changed something, and the date is your best clue. Check the site's release log, the tag manager's [version history](doc:google-tag-manager/use/publish), the consent tool's settings, plugin updates and the analytics tool's own change log. A slow slide points to the audience instead: browsers, consent choices, traffic mix.

If a container version caused it, roll back first and investigate afterwards. Every day of wrong data stays wrong.

## Before you call it a fault

Two tools that count different things will never match, and a gap that stays the same size does little harm. Write down the normal gap between analytics and your order system. The day it changes is the day to investigate.
