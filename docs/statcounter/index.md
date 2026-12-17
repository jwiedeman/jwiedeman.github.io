---
title: Statcounter
summary: An Irish web analytics service running since 1999, with a free plan, per-visitor activity logs that show IP addresses, session replay and conversion goals; unlike the newer privacy-first tools, it uses cookies and stores IPs.
status: reviewed
checked: 2026-12-16
sources:
  - https://statcounter.com/about/mission/
  - https://statcounter.com/pricing/
  - https://statcounter.com/about/legal/
  - https://statcounter.com/support/faq/316-what-to-include-in-your-privacy-policy/
  - https://statcounter.com/support/faq/15-why-is-this-service-free/
  - https://statcounter.com/support/session-replay/
---

Statcounter began in 1999 as a fast, invisible hit counter built by its founder, Aodhán Cullen, and grew into a hosted analytics service run from Dublin. A JavaScript snippet on each page records every page load; the reports center on recent visitor activity (each visitor's path, referrer, location and IP), plus summaries of pages, sources, keywords, devices and conversion rate. The company also publishes **Statcounter Global Stats**, the widely cited browser and platform market-share figures built from its network.

## How it differs from GA4 and from cookieless tools

- **Visitor-level by design.** The activity feeds list individual visitors with IP addresses, which you can label and get alerts for when they return. That suits small businesses watching who visits; it is personal data under the GDPR.
- **Cookies.** Statcounter uses an `is_unique` cookie to tell new from returning visitors. Visitors with cookies disabled are still counted, but as new on every page load.
- **Short history on the free plan.** The free Basic plan keeps 14 days of data; paid plans keep 3 years.
- **Session replay** is sold as an add-on to any plan.

## Who it suits

- Small sites and businesses that want to see individual visits, paths and returning visitors without setting anything up.
- People who want a free counter or a simple traffic log with no developer work.

## When to use something else

- **You want to avoid consent banners.** Statcounter uses cookies and processes IP addresses; in the EU that normally means asking for consent.
- **You need events.** There is no custom event API; conversions are based on reaching a URL or an exit link.
- **You need server-side or app collection.** Statcounter collects through its page snippet; we found no collection API in its documentation.
- **You need long history on a free plan.**

Start with [installing the code](doc:statcounter/setup/install).
