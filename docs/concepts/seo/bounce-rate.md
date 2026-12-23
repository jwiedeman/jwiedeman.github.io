---
title: "Bounce rate"
group: "Measuring"
order: 6
terms: ["bounce rate"]
summary: "Bounce rate is a different calculation in GA4, Universal Analytics and Plausible. What each one counts, and which settings move the number without any change in visitors."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The percentage of sessions that were not engaged ((Sessions Minus Engaged sessions) divided by Sessions)."
      - "The number of sessions that lasted longer than 10 seconds, or had a key event, or had 2 or more screen views."
      - "Marking an event as a key event affects reports from time of creation. It doesn't change historic data."
  - url: https://www.analyticsmania.com/post/bounce-rate-in-google-analytics-4/
    quotes:
      - "In the past, bounce rate was calculated as a percentage of sessions where there was only one pageview or interaction (event)."
      - "The default is 10 seconds. But you can increase it up to 60 seconds."
      - "Then go to Configure tag settings > Show more > Adjust session timeout."
      - "fewer sessions will be considered engaged, and your bounce rate will go up"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "By default, Plausible marks a visit as a bounce unless the visitor does at least one of the following"
      - "Any custom event a visitor triggers counts as engagement and removes them from the bounce count."
      - "plausible('Custom Event', {interactive: false})"
  - url: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
    quotes:
      - "making sure that the page content is closely related to the queries your audience is using to find you"
      - "Landing page report with a filter to include only sessions from google organic"
---

Bounce rate is the share of visits in which nothing much happened. What counts as "nothing much" depends on the tool, so a bounce rate means little until you know which one produced it.

| Tool | A visit is a bounce when |
|---|---|
| GA4 | It lasted 10 seconds or less, had no key event and had fewer than two page views[^1] |
| Universal Analytics (closed) | It had only one page view or interaction, according to the training site Analytics Mania[^2] |
| Plausible | The visitor saw one page and triggered no custom event[^3] |

Take someone who reads one article for five minutes and leaves. Universal Analytics called that a bounce. GA4 does not, because the visit passed 10 seconds. Plausible does, unless an event fired. Never put GA4 and Universal Analytics figures on one trend line, and ignore any benchmark that does not name its tool.

In GA4, bounce rate is simply 100% minus engagement rate.[^1] Report one of them, not both.

## Changes that move it without any change in visitors

**A new key event.** One key event is enough to make a session engaged.[^1] Mark something that fires on every page, such as a scroll or a page view, and the bounce rate falls toward zero. The change starts on the day you mark it, because past data is not recalculated,[^1] so it looks like a sudden improvement. See [key events](doc:google-analytics/setup/key-events).

**The engaged session timer.** The 10 seconds can be raised to as much as 60. In the web data stream, open **Configure tag settings**, choose **Show more**, then **Adjust session timeout**. A longer timer raises the bounce rate.[^2] Note the date of the change.

**A new custom event in Plausible.** Any custom event ends the bounce, even one that fires by itself. Add `{interactive: false}` to events that are not a sign of interest.[^3]

**A tag that fires twice.** Two page views in one load make every visit engaged. A bounce rate close to zero is a reason to look for [duplicate events](doc:concepts/tracking/duplicate-events), not to celebrate.

## Read it on search landing pages

Use GA4's Landing page report, filtered to google / organic.[^4] Compare pages with the same job: a glossary entry and a product page should not have the same rate. If engagement from search drops, Google's advice is to check that the page is closely related to the queries that bring people to it.[^4]

A high rate is not a fault in itself. Opening hours, a definition or a phone number can be read in under ten seconds. Look at whether the page produces [conversions](doc:concepts/seo/conversion-tracking) before you redesign it.

For what Google does and does not take from visitor behavior, see [user experience metrics](doc:concepts/seo/user-experience-metrics).
