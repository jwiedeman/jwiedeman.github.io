---
title: Kissmetrics
summary: A person-based analytics tool that joins a visitor's anonymous visits to their account after signup, so funnels, cohorts and revenue are counted per person; free to 100,000 events a month.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/about-kissmetrics
  - https://support.kissmetrics.io/docs/identities
  - https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
  - https://support.kissmetrics.io/docs/how-recent-is-my-data-1
  - https://support.kissmetrics.io/docs/deleting-data-from-your-site
  - https://kissmetrics.io/pricing
  - https://support.kissmetrics.io/docs/does-kissmetrics-track-bounce-rate-average-time-on-site-or-exits-1
  - https://support.kissmetrics.io/reference/api-specifications-1
  - https://www.prnewswire.com/news-releases/kissmetrics-acquires-sandstorm-analytics-to-power-new-gaming-focused-analytics-302417465.html
---

Kissmetrics records **people**, not sessions. Each browser gets an anonymous ID; when the visitor signs up or logs in, your code calls `identify`, and everything that browser did before is joined to the named person. Reports then answer questions such as "which campaign brought the customers who are still paying".

It has three building blocks: **events** (things a person did, such as `Signed Up`), **properties** (facts attached to an event or a person, such as `Plan`), and **identities**. Data arrives through a JavaScript library, server libraries, an HTTP API, CSV or JSON imports, and integrations with tools such as Shopify, Salesforce and Segment.

## Who it suits

- Subscription software and online stores that want to follow a customer from first visit to purchase and beyond.
- Marketers who need revenue per campaign without building a warehouse.
- Teams that can add a few lines of code at signup, login and payment. Without `identify`, Kissmetrics is just a visit counter.

## When to use something else

- **You need page-level traffic reports**: bounce rate, exits, time on page or session length. Kissmetrics does not calculate them at all; Google Analytics or a lighter traffic tool fits better.
- **You need to delete or correct bad data.** Events and properties cannot be edited or removed after the fact; the documented fix is to hide them, or to export, clean and reimport into a new site. See [Delete data](doc:kissmetrics/admin/delete-data).
- **You need live numbers.** Reports lag by [[fact:kissmetrics#processing_delay]]; only the Live view is immediate.
- **You track millions of anonymous page views.** Pricing is per event, and page-view tracking multiplies events.

## Cost

Free covers [[fact:kissmetrics#free_events]] with [[fact:kissmetrics#free_seats]] seats. Growth starts at [[fact:kissmetrics#growth_price]] with unlimited seats. See [Plans](doc:kissmetrics/admin/plans).

## What surprises people

- **Names are not case-sensitive**: `Signed Up` and `signed up` are one event. Property values are case-sensitive.
- **Joining identities can take up to six hours**, so a person may briefly appear twice.
- **An `alias` cannot be undone.** One bad line of code can merge thousands of people into one profile for good.
- **The tracking server always answers `200 OK`**, even to bad requests.

Start with [Install](doc:kissmetrics/setup/install), then [Identify people](doc:kissmetrics/setup/identify-users).
