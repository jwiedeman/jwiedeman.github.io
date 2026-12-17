---
title: Clicky
summary: Real-time web analytics from Roxr Software that shows each visitor and their actions, uses no tracking cookies and anonymizes IPs by default, and costs nothing for one small site or from $9.99 a month.
status: reviewed
checked: 2026-12-16
sources:
  - https://clicky.com/help/pricing
  - https://clicky.com/help/faq/privacy
  - https://clicky.com/help/faq/common/who
  - https://clicky.com/help/faq/common/storage
  - https://clicky.com/help/faq/tracking/uniques
  - https://clicky.com/help/track-adblock-visitors
  - https://clicky.com/help/faq/features/visitors/bots
---

Clicky logs every visit as a session you can open: where the visitor came from, each page and action, and how long they stayed. Reports update in real time, and **Spy** shows people moving through the site as it happens. Aggregate reports cover content, referrers, searches, campaigns, goals and revenue, with heatmaps and uptime monitoring on higher plans.

A Roxr Software product since 2006, it is run from Portland, Oregon.

## How it treats privacy

By default Clicky applies its **visitor privacy** setting to everyone: IP addresses are anonymized, no tracking cookies are set, and a service-wide opt-out is honored. The cost is accuracy: without a cookie, unique and returning visitors are estimates. You can apply privacy only to visitors in the EEA and Brazil, or turn it off, or let individual visitors opt in after consent. See [Consent and privacy](doc:clicky/setup/consent).

## Who it suits

- Site owners who want to see individual visits live, not just totals.
- Small sites: the free plan covers [[fact:clicky#free_limits]].
- People who want privacy-friendly defaults without configuring them.
- Sites hurt by ad blockers: Clicky documents a reverse-proxy setup so tracking runs from your own domain.

## When to use something else

- **Mobile apps or product analytics.** Clicky is built around website visits. It has no cross-device user profiles, cohorts or events with properties; actions are URLs and conversions are goals.
- **Large traffic.** Plans are sized by daily page views up to 20 million, and going far over the monthly allowance switches tracking off until the month ends.
- **Long visitor-level history.** Individual sessions and heatmaps are kept for [[fact:clicky#session_history]], and free accounts keep [[fact:clicky#free_history]] of anything.
- **Many users.** You can create only as many sub-users as your plan allows sites.

## What surprises people

- The tracking code rejects traffic from domains not registered for the site, and a strict `Referrer-Policy` header on your site makes that check discard everything.
- Goals and server-side logging need a Pro plan or higher; heatmaps need Pro Plus.
- Bots that run JavaScript are filtered aggressively, so totals are often lower than other tools'.

Start with [Install](doc:clicky/setup/install).
