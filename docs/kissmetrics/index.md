---
title: Kissmetrics
summary: A person-based analytics tool that joins a visitor's anonymous visits to their account after signup, so funnels, cohorts and revenue are counted per person; free to 100,000 events a month.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/about-kissmetrics
    quotes:
      - "Kissmetrics is a person-based analytics product"
      - "we can attribute their previously anonymous activity with their customer activity post-signup"
      - "Which marketing campaigns are bringing the most active customers to your site?"
  - url: https://kissmetrics.io/product/workflows/integrations
    quotes:
      - "The Kissmetrics app on the Shopify App Store."
      - "Add Kissmetrics as a destination and your existing tracking plan flows in unchanged."
      - "Send renewals, refunds, failed payments or anything else from your backend or a webhook."
      - "Native iOS tracking, with events kept while the phone is offline."
  - url: https://support.kissmetrics.io/docs/does-kissmetrics-track-bounce-rate-average-time-on-site-or-exits-1
    quotes:
      - "Because of this, these metrics are not available"
      - "Time on Site/Session Length"
  - url: https://support.kissmetrics.io/docs/deleting-data-from-your-site
    quotes:
      - "there is not currently a way to simply edit, delete, or purge data for specific events or properties"
  - url: https://support.kissmetrics.io/docs/how-recent-is-my-data-1
    quotes:
      - "As up-to-date as the last time we've processed data (about 30 minutes)."
      - "Displays activity in realtime, as it is happening."
  - url: https://kissmetrics.io/pricing
    quotes:
      - "Free up to 100k events a month, with no card"
      - "100k events a month, 3 seats, no card"
      - "Unlimited seats and integrations"
      - "$99 covers 500k events"
      - "Growth. The Performance report puts campaign, signup and revenue on the same person"
      - "Any tracked action a person takes: a pageview, a signup, a purchase, a click."
  - url: https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
    quotes:
      - "Event names are not case sensitive."
      - "The value of a property is case sensitive."
  - url: https://support.kissmetrics.io/docs/identities
    quotes:
      - "Every 6 hours users who have had alias calls called on them are aliased together."
      - "Calling alias is not reversible, and should be used with some caution"
  - url: https://support.kissmetrics.io/reference/api-specifications-1
    quotes:
      - "we'll respond with a 200 OK status, even if some of these parameters are \"incorrect\""
  - url: https://kissmetrics.io/product/track
    quotes:
      - "Safari caps first-party cookies at seven days, so a visitor returning after longer than that can be counted as new."
  - url: https://kissmetrics.io/updates
    quotes:
      - "We are rebuilding Kissmetrics from the ground up."
      - "Migrating reporting to a new engine"
---

Kissmetrics records **people**, not sessions. Each browser gets an anonymous ID. When the visitor signs up or logs in, your code calls `identify`, and what that browser did before is joined to the named person.[^1] Reports can then answer questions such as "which campaign brought the customers who are still paying".

It has three building blocks: **events** (things a person did, such as `Signed Up`), **properties** (facts attached to an event or a person, such as `Plan`) and **identities**. Data comes from a JavaScript library, a server API, iOS and Android SDKs, and connections such as Shopify and Segment.[^2]

## Who it suits

- Subscription software and online stores that want to follow a customer from first visit to purchase and beyond.
- Marketers who need revenue per campaign without building a warehouse. That report is on the paid plan only.[^6]
- Teams that can add a few lines of code at signup, login and payment. Without `identify`, each device stays a separate anonymous visitor.

## When to use something else

- **You need page-level traffic reports.** Bounce rate, exits, time on page and session length are not available.[^3]
- **You need to correct bad data.** Events and properties cannot be edited or deleted.[^4] See [the workarounds](doc:kissmetrics/admin/delete-data).
- **You need live reports.** They lag by [[fact:kissmetrics#processing_delay]]; the Live view is immediate.[^5]
- **You have millions of anonymous page views.** You pay by event, and a page view is one.[^6]

## Cost

Free covers [[fact:kissmetrics#free_events]] and [[fact:kissmetrics#free_seats]] seats. Growth starts at [[fact:kissmetrics#growth_price]], with unlimited seats.[^6] See [Plans](doc:kissmetrics/admin/plans).

## What surprises people

- **Names are not case-sensitive**: `Signed Up` and `signed up` are one event. Property values are case-sensitive.[^7]
- **Joining identities can take up to six hours**, so a person may briefly appear twice.[^8]
- **An `alias` cannot be undone.**[^8] One bad line of code can merge many people into one profile.
- **The tracking server answers `200 OK` even to bad requests.**[^9]
- **Safari keeps the ID cookie for seven days at most**, so a visitor who returns later without logging in can count as new.[^10]

The product is in the middle of a rebuild. In 2026 Kissmetrics began moving reports to a new engine and announced a rewritten app, "v2".[^11] Expect screens and menu names to move away from what its help center, and these pages, describe.

Start with [Install](doc:kissmetrics/setup/install), then [Identify people](doc:kissmetrics/setup/identify-users).
