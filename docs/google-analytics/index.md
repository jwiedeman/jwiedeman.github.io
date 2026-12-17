---
title: Google Analytics 4
summary: Google's free analytics for websites and apps. It records events, groups them into sessions and users, and reports on where people came from and what they did.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10089681
  - https://support.google.com/analytics/answer/9679158
  - https://support.google.com/analytics/answer/11202874
  - https://support.google.com/analytics/answer/13331292
  - https://support.google.com/analytics/answer/11198161
  - https://support.google.com/analytics/answer/9358801
  - https://support.google.com/analytics/answer/17016975
  - https://developers.google.com/analytics/devguides/collection/ga4/tag-options
---

GA4 answers four questions: how many people came, where from, what they did, and which of those visits led to something you care about. The standard version is free. Analytics 360 is the paid version, with higher limits, faster data and a service agreement; it is sold by contract.

## How it works

1. You create a **property** in Google Analytics and add a **data stream** for each website or app. A web stream has a measurement ID that looks like `G-XXXXXXX`.
2. You put Google's tag on every page (or the Firebase SDK in the app).
3. The tag stores a random visitor ID in a first-party cookie named `_ga` and sends an **event** to Google for each page view, click or purchase. Each event can carry **parameters**, such as the page address or the order value.
4. Google processes the events into sessions, users, traffic sources and reports. Realtime shows activity within minutes. Finished reports take [[fact:google-analytics#processing_time]].

That is the whole model. A page view is an event, a purchase is an event, and a session is only a label shared by events that happened close together.

## Words you will meet

| Word | Meaning |
|---|---|
| Event | One thing that happened, such as `page_view` or `purchase` |
| Parameter | A detail attached to an event, such as `value` or `page_location` |
| User property | A detail attached to a person, such as a membership tier |
| Key event | An event you marked as important |
| Conversion | A key event shared with Google Ads. Before March 2024, GA4 called key events "conversions" |
| Dimension, metric | A label you group by; a number you count |

## Who it suits

- Sites and apps that buy Google Ads. Audiences and conversions pass straight into bidding.
- Teams that want raw event data at no license cost. The [BigQuery export](doc:google-analytics/setup/bigquery-export) is included in the free version.
- Anyone who needs one report covering a website and its app.

## When to use something else

- **You want simple numbers without setup.** GA4 expects you to define events, register dimensions and build reports. A small page-view counter is quicker to run and to read.
- **You cannot send visitor data to Google.** GA4 is hosted only by Google. If law, contract or policy rules that out, use a tool you can host yourself.
- **You want accurate counts without a consent banner.** Where consent is required, visitors who refuse are missing or [estimated](doc:google-analytics/setup/consent).
- **You need individual-level product analysis.** Retention by feature, long funnels and account-level views are easier in product analytics tools.
- **You need long history in the interface.** Detailed data is kept for [[fact:google-analytics#retention_max]] at most in the free version, and only [[fact:google-analytics#retention_default]] unless you [change the setting](doc:google-analytics/admin/data-retention).
- **You need it to match your books.** Ad blockers, consent and browser limits mean GA4 always records fewer orders than your shop did. Use it for proportions and trends, not accounting.

## What surprises people

- Parameters you send do not appear in reports until you [register them](doc:google-analytics/setup/custom-dimensions), and registration does not reach back in time.
- Reports and explorations can show different totals for the same question. [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) lists the reasons.
- A property cannot be refilled. Data missed, filtered out or sent under the wrong name is gone or stays wrong.

Start with [a short plan](doc:google-analytics/setup/plan), then [install the tag](doc:google-analytics/setup/install).
